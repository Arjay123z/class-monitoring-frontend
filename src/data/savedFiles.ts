export type SaveStatus = 'synced' | 'waiting' | 'failed' | 'local-failed'

export type SavedFile = {
  id: string
  studentId: string
  name: string
  status: SaveStatus
}

export const initialSavedFiles: SavedFile[] = [
  {
    id: 'AS-001',
    studentId: 'SAMPLE-0013',
    name: 'report_draft.docx',
    status: 'waiting',
  },
  {
    id: 'AS-002',
    studentId: 'SAMPLE-0013',
    name: 'notes.txt',
    status: 'synced',
  },
]

export function isUnsynced(file: SavedFile): boolean {
  return file.status === 'waiting' || file.status === 'failed'
}