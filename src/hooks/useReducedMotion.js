import { useSyncExternalStore } from 'react'

const mediaQuery = () => window.matchMedia('(prefers-reduced-motion: reduce)')

function subscribe(onChange) {
  const query = mediaQuery()
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => mediaQuery().matches,
    () => false,
  )
}
