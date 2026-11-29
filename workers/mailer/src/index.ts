/**
 * お問い合わせの通知を送る Worker。
 * Pages Functions（functions/api/contact.ts）から Service binding で呼ばれる。
 * 公開 URL は持たない（wrangler.toml で workers_dev / preview_urls を切っている）。
 * 送信は Cloudflare Email Service の send_email binding（EMAIL）で行う。
 */

interface Env {
  EMAIL: SendEmail;
}

const FROM = { name: 'jukiya-nakazawa.com', email: 'noreply@mail.jukiya-nakazawa.com' };
const TO = 'contact@jukiya-nakazawa.com';

type Inquiry = {
  name: string;
  company: string;
  email: string;
  message: string;
  submittedAt: string;
};

function isInquiry(value: unknown): value is Inquiry {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.name === 'string' &&
    v.name.length > 0 &&
    typeof v.company === 'string' &&
    typeof v.email === 'string' &&
    v.email.length > 0 &&
    typeof v.message === 'string' &&
    v.message.length > 0 &&
    typeof v.submittedAt === 'string'
  );
}

function formatJst(iso: string): string {
  const date = new Date(iso);
  const valid = Number.isNaN(date.getTime()) ? new Date() : date;
  return new Intl.DateTimeFormat('ja-JP', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(valid);
}

function buildText(inquiry: Inquiry): string {
  return [
    'サイトのお問い合わせフォームから送信がありました。',
    '',
    `お名前: ${inquiry.name}`,
    `会社名: ${inquiry.company || '（未記入）'}`,
    `メールアドレス: ${inquiry.email}`,
    `送信日時: ${formatJst(inquiry.submittedAt)}（日本時間）`,
    '',
    'ご相談内容:',
    inquiry.message,
    '',
  ].join('\n');
}

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);
    if (request.method !== 'POST' || url.pathname !== '/send') {
      return new Response('Not Found', { status: 404 });
    }

    let payload: unknown;
    try {
      payload = await request.json();
    } catch {
      return new Response('Bad Request', { status: 400 });
    }
    if (!isInquiry(payload)) {
      return new Response('Bad Request', { status: 400 });
    }

    try {
      const result = await env.EMAIL.send({
        from: FROM,
        to: TO,
        replyTo: payload.email,
        subject: `【お問い合わせ】${payload.name} 様`,
        text: buildText(payload),
      });
      return Response.json({ messageId: result.messageId });
    } catch (err) {
      const code = (err as { code?: string }).code ?? (err instanceof TypeError ? 'TypeError' : 'unknown');
      console.error('send failed', code, err);
      return new Response(`Send failed: ${code}`, { status: 502 });
    }
  },
} satisfies ExportedHandler<Env>;
