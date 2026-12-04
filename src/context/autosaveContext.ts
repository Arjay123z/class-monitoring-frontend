import { createContext, useContext } from 'react'
import type { SavedFile } from '../data/savedFiles'

export type AutosaveContextValue = {
  files: SavedFile[]
  syncAll: (studentId: string) => void
}

export const AutosaveContext = createContext<AutosaveContextValue | null>(null)

export function useAutosave(): AutosaveContextValue {
  const value = useContext(AutosaveContext)
  if (!value) {
    throw new Error('useAutosave must be used inside AutosaveProvider')
  }
  return value
}