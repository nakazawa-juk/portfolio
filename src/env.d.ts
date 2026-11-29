interface ImportMetaEnv {
  /** Cloudflare Web Analytics のトークン。無いときはタグを出さない */
  readonly PUBLIC_CF_ANALYTICS_TOKEN?: string;
  /** Cloudflare Turnstile のサイトキー */
  readonly PUBLIC_TURNSTILE_SITE_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
