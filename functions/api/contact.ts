/**
 * お問い合わせフォームの受け口（Cloudflare Pages Functions）。
 * POST /api/contact を受け、入力の検証 → Turnstile の検証 → 送信用 Worker（MAILER）へ渡す。
 * フォームは JS なしの通常送信なので、結果はページの移動（303）で返す。
 */

interface Env {
  TURNSTILE_SECRET_KEY?: string;
  MAILER: Fetcher;
}

const LIMITS = {
  name: 100,
  company: 100,
  email: 254,
  message: 5000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

type Inquiry = {
  name: string;
  company: string;
  email: string;
  message: string;
};

function field(form: FormData, key: string): string {
  const value = form.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

/** 1行で使う項目から改行と制御文字を取り除く（件名などに入るため） */
function singleLine(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();
}

function validate(form: FormData): Inquiry | null {
  const inquiry: Inquiry = {
    name: singleLine(field(form, 'name')),
    company: singleLine(field(form, 'company')),
    email: singleLine(field(form, 'email')),
    message: field(form, 'message'),
  };

  if (!inquiry.name || !inquiry.email || !inquiry.message) return null;
  if (inquiry.name.length > LIMITS.name) return null;
  if (inquiry.company.length > LIMITS.company) return null;
  if (inquiry.email.length > LIMITS.email) return null;
  if (inquiry.message.length > LIMITS.message) return null;
  if (!EMAIL_PATTERN.test(inquiry.email)) return null;

  return inquiry;
}

async function verifyTurnstile(token: string, secret: string, ip: string | null): Promise<boolean> {
  if (!token) return false;

  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);

  const res = await fetch(TURNSTILE_VERIFY_URL, { method: 'POST', body });
  if (!res.ok) return false;
  const result = (await res.json()) as { success?: boolean };
  return result.success === true;
}

function redirect(request: Request, path: string): Response {
  return Response.redirect(new URL(path, request.url).toString(), 303);
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const fail = () => redirect(request, '/contact/error');

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail();
  }

  const inquiry = validate(form);
  if (!inquiry) return fail();

  if (!env.TURNSTILE_SECRET_KEY) {
    console.error('TURNSTILE_SECRET_KEY is not set');
    return fail();
  }
  const human = await verifyTurnstile(
    field(form, 'cf-turnstile-response'),
    env.TURNSTILE_SECRET_KEY,
    request.headers.get('CF-Connecting-IP'),
  );
  if (!human) return fail();

  try {
    // Service binding 経由なので、URL のホスト名は実在しなくてよい（形式として必要なだけ）
    const res = await env.MAILER.fetch('https://mailer.internal/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...inquiry, submittedAt: new Date().toISOString() }),
    });
    if (!res.ok) {
      console.error('mailer responded', res.status, await res.text());
      return fail();
    }
  } catch (err) {
    console.error('mailer call failed', err);
    return fail();
  }

  return redirect(request, '/contact/thanks');
};
