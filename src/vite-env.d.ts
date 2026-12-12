/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GA4_MEASUREMENT_ID?: string;
  readonly VITE_ENABLE_SHUTTER_PRELOADER?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
