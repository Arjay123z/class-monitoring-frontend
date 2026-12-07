import { useCallback } from 'react'
import type { ReactNode } from 'react'
import { initialConflicts } from '../data/conflicts'
import type { Conflict, ConflictResponse } from '../data/conflicts'
import { usePersistentState } from '../hooks/usePersistentState'
import { ConflictContext } from './conflictContext'
import type { NewConflict } from './conflictContext'

export function ConflictProvider({ children }: { children: ReactNode }) {
  const [conflicts, setConflicts] = usePersistentState<Conflict[]>(
    'conflicts',
    initialConflicts,
  )

  const respond = useCallback(
    (id: string, response: ConflictResponse) => {
      setConflicts((current) =>
        current.map((c) =>
          c.id === id ? { ...c, status: 'responded', response } : c,
        ),
      )
    },
    [setConflicts],
  )

  const addConflict = useCallback(
    (item: NewConflict) => {
      setConflicts((current) => [
        ...current,
        { ...item, id: `CF-${Date.now()}`, status: 'pending', response: null },
      ])
    },
    [setConflicts],
  )

  const updateConflict = useCallback(
    (id: string, patch: Partial<Conflict>) => {
      setConflicts((current) =>
        current.map((c) => (c.id === id ? { ...c, ...patch } : c)),
      )
    },
    [setConflicts],
  )

  return (
    <ConflictContext.Provider
      value={{ conflicts, respond, addConflict, updateConflict }}
    >
      {children}
    </ConflictContext.Provider>
  )
}