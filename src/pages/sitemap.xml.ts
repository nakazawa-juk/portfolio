import type { APIRoute } from 'astro';

// 公開ページだけを載せる（noindex の 404・/contact/thanks・/contact/error は入れない）
// 書き出しは about/index.html の形なので、canonical と同じく末尾に / を付ける
const SITE = 'https://jukiya-nakazawa.com';
const paths = ['/', '/service/', '/about/', '/works/', '/contact/', '/privacy/'];

export const GET: APIRoute = () => {
  const urls = paths.map((path) => `  <url><loc>${new URL(path, SITE).toString()}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
