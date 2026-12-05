/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_JAZZCASH_PAYMENT_URL?: string
  readonly VITE_WHATSAPP_NUMBER?: string
  readonly VITE_SITE_URL?: string
  readonly VITE_DEFAULT_TRAILER_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
