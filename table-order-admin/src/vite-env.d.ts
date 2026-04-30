/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_USE_MOCK: string;
  readonly VITE_SSE_RETRY_MAX: string;
  readonly VITE_SSE_RETRY_INTERVAL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
