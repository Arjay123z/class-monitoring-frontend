import { STORAGE_PREFIX } from '../hooks/usePersistentState'

export function resetDemoData() {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(STORAGE_PREFIX))
      .forEach((k) => localStorage.removeItem(k))
  } catch {
    // storage blocked: ignore
  }
  window.location.reload()
}