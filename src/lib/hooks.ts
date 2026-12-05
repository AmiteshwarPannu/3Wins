import { useCallback, useSyncExternalStore } from 'react'

/**
 * Whether a CSS media query matches, kept live as it changes. The prerendered
 * HTML assumes `false`, so build mobile-first and switch on when it matches.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (notify: () => void) => {
      const media = window.matchMedia(query)
      media.addEventListener('change', notify)
      return () => media.removeEventListener('change', notify)
    },
    [query],
  )
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false)
}

/** Reduced-motion preference that stays correct through prerender hydration. */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
