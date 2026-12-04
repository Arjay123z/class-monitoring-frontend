import { createContext, useContext } from 'react'
import type { SavedFile, SaveStatus } from '../data/savedFiles'

export type AutosaveContextValue = {
  files: SavedFile[]
  syncAll: (studentId: string) => void
  setStatus: (id: string, status: SaveStatus) => void
  retry: (id: string) => void
}

export const AutosaveContext = createContext<AutosaveContextValue | null>(null)

export function useAutosave(): AutosaveContextValue {
  const value = useContext(AutosaveContext)
  if (!value) {
    throw new Error('useAutosave must be used inside AutosaveProvider')
  }
  return value
}