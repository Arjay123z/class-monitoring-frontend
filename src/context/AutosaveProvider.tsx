import type { ReactNode } from 'react'
import { initialSavedFiles, isUnsynced } from '../data/savedFiles'
import type { SavedFile, SaveStatus } from '../data/savedFiles'
import { AutosaveContext } from './autosaveContext'
import { usePersistentState } from '../hooks/usePersistentState'

export function AutosaveProvider({ children }: { children: ReactNode }) {
    const [files, setFiles] = usePersistentState<SavedFile[]>('saved-files', initialSavedFiles)

  function syncAll(studentId: string) {
    setFiles((current) =>
      current.map((f) =>
        f.studentId === studentId && isUnsynced(f)
          ? { ...f, status: 'synced' }
          : f,
      ),
    )
  }

  function setStatus(id: string, status: SaveStatus) {
    setFiles((current) =>
      current.map((f) => (f.id === id ? { ...f, status } : f)),
    )
  }

  function retry(id: string) {
    setStatus(id, 'waiting')
    window.setTimeout(() => setStatus(id, 'synced'), 1200)
  }

  return (
    <AutosaveContext.Provider value={{ files, syncAll, setStatus, retry }}>
      {children}
    </AutosaveContext.Provider>
  )
}