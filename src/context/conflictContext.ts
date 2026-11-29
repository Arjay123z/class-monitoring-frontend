import { createContext, useContext } from 'react'
import type { Conflict, ConflictResponse } from '../data/conflicts'

export type ConflictContextValue = {
  conflicts: Conflict[]
  respond: (id: string, response: ConflictResponse) => void
}

export const ConflictContext = createContext<ConflictContextValue | null>(null)

export function useConflicts(): ConflictContextValue {
  const value = useContext(ConflictContext)
  if (!value) {
    throw new Error('useConflicts must be used inside ConflictProvider')
  }
  return value
}