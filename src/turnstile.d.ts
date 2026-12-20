interface Window {
  turnstile?: {
    render: (
      el: string | HTMLElement,
      options: Record<string, unknown>,
    ) => string
    reset: (id?: string) => void
    remove: (id: string) => void
  }
}

interface ImportMetaEnv {
  readonly VITE_TURNSTILE_SITE_KEY: string
}
