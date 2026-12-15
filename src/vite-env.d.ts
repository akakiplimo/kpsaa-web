/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Set to "hash" to use #/about style URLs (for hosts without an SPA fallback). */
  readonly VITE_ROUTER?: 'history' | 'hash';
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
