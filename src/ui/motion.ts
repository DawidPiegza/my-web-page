export const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)'

export function rise(delayMs: number) {
  return {
    animation: `rise-in 500ms ${EASE_OUT} ${delayMs}ms both`,
    '@media (prefers-reduced-motion: reduce)': {
      animation: `fade-in 240ms ease ${delayMs}ms both`,
    },
  }
}

export function fadeIn(delayMs: number) {
  return {
    animation: `fade-in 500ms ease ${delayMs}ms both`,
    '@media (prefers-reduced-motion: reduce)': {
      animation: `fade-in 240ms ease ${delayMs}ms both`,
    },
  }
}
