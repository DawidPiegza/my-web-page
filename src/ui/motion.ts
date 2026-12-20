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

export function reveal(open: boolean, delayMs = 0) {
  return {
    display: 'grid',
    gridTemplateRows: open ? '1fr' : '0fr',
    opacity: open ? 1 : 0,
    visibility: open ? 'visible' : 'hidden',
    transform: open ? 'none' : 'translateY(8px)',
    transition: open
      ? `grid-template-rows 400ms ${EASE_OUT} ${delayMs}ms, opacity 300ms ease ${delayMs}ms, transform 400ms ${EASE_OUT} ${delayMs}ms, visibility 0s`
      : `grid-template-rows 200ms ease, opacity 150ms ease, transform 200ms ease, visibility 0s 200ms`,
    '& > *': { minHeight: 0, overflow: open ? 'visible' : 'hidden' },
    '@media (prefers-reduced-motion: reduce)': {
      transform: 'none',
      transition: open
        ? `opacity 240ms ease ${delayMs}ms, visibility 0s`
        : 'opacity 150ms ease, visibility 0s 150ms',
    },
  }
}
