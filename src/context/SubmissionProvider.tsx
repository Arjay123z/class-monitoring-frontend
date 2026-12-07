import { useState } from 'react'
import type { ReactNode } from 'react'
import { SubmissionContext } from './submissionContext'
import type { Draft, SubmissionItem } from './submissionContext'
import { usePersistentState } from '../hooks/usePersistentState'

export function SubmissionProvider({ children }: { children: ReactNode }) {
  const [submissions, setSubmissions] = usePersistentState<SubmissionItem[]>('submissions', [])
  const [draft, setDraft] = useState<Draft | null>(null)

  function addSubmission(item: Omit<SubmissionItem, 'id'>) {
    setSubmissions((current) => [
      ...current,
      { ...item, id: `SM-${current.length + 1}` },
    ])
  }

  return (
    <SubmissionContext.Provider
      value={{ submissions, draft, setDraft, addSubmission }}
    >
      {children}
    </SubmissionContext.Provider>
  )
}