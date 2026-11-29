import { useEffect } from 'react'

export const INACTIVITY_MS = 15 * 60 * 1000

export function useInactivity(ms: number, onIdle: () => void) {
  useEffect(() => {
    let timer = window.setTimeout(onIdle, ms)

    function reset() {
      window.clearTimeout(timer)
      timer = window.setTimeout(onIdle, ms)
    }

    const events = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart']
    events.forEach((name) => window.addEventListener(name, reset))

    return () => {
      window.clearTimeout(timer)
      events.forEach((name) => window.removeEventListener(name, reset))
    }
  }, [ms, onIdle])
}