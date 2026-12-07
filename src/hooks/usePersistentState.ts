import { useEffect, useRef, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'

// Change the version when the shape of the saved data changes.
export const STORAGE_PREFIX = 'cbit-lab-v1:'

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key)
    return raw === null ? fallback : (JSON.parse(raw) as T)
  } catch {
    // storage blocked or broken JSON: use the mock data
    return fallback
  }
}

export function usePersistentState<T>(
  key: string,
  initial: T,
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => read(key, initial))
  const initialRef = useRef(initial)

  // Save on every change.
  useEffect(() => {
    try {
      const text = JSON.stringify(value)
      if (localStorage.getItem(STORAGE_PREFIX + key) !== text) {
        localStorage.setItem(STORAGE_PREFIX + key, text)
      }
    } catch {
      // storage full or blocked: ignore
    }
  }, [key, value])

  // Follow changes made by another tab.
  useEffect(() => {
    function handleStorage(event: StorageEvent) {
      if (event.key !== STORAGE_PREFIX + key) return
      if (event.newValue === null) {
        setValue(initialRef.current)
        return
      }
      try {
        setValue(JSON.parse(event.newValue) as T)
      } catch {
        // ignore broken data
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [key])

  return [value, setValue]
}