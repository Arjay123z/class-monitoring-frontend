import { STORAGE_PREFIX } from '../hooks/usePersistentState'
import { clearSession } from '../services/sessions'

export function resetDemoData() {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(STORAGE_PREFIX))
      .forEach((k) => localStorage.removeItem(k))
  } catch {
    // storage blocked: ignore
  }
  clearSession()
  window.location.assign('/instructor/login')
}