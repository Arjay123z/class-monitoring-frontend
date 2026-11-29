import { useState } from 'react'
import type { ReactNode } from 'react'
import { initialConflicts } from '../data/conflicts'
import type { Conflict, ConflictResponse } from '../data/conflicts'
import { ConflictContext } from './conflictContext'

export function ConflictProvider({ children }: { children: ReactNode }) {
  const [conflicts, setConflicts] = useState<Conflict[]>(initialConflicts)

  function respond(id: string, response: ConflictResponse) {
    setConflicts(
      conflicts.map((c) =>
        c.id === id ? { ...c, status: 'responded', response } : c,
      ),
    )
  }

  return (
    <ConflictContext.Provider value={{ conflicts, respond }}>
      {children}
    </ConflictContext.Provider>
  )
}