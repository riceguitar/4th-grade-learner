/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the persistence API. Defaults to '/api.php' (same origin). */
  readonly VITE_API_BASE?: string
}
interface ImportMeta {
  readonly env: ImportMetaEnv
}
