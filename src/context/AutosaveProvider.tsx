import { useState } from 'react'
import type { ReactNode } from 'react'
import { initialSavedFiles, isUnsynced } from '../data/savedFiles'
import type { SavedFile } from '../data/savedFiles'
import { AutosaveContext } from './autosaveContext'

export function AutosaveProvider({ children }: { children: ReactNode }) {
  const [files, setFiles] = useState<SavedFile[]>(initialSavedFiles)

  function syncAll(studentId: string) {
    setFiles((current) =>
      current.map((f) =>
        f.studentId === studentId && isUnsynced(f)
          ? { ...f, status: 'synced' }
          : f,
      ),
    )
  }

  return (
    <AutosaveContext.Provider value={{ files, syncAll }}>
      {children}
    </AutosaveContext.Provider>
  )
}