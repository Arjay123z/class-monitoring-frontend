import { createContext, useContext } from 'react'
import type { Student } from '../data/students'

export type StudentContextValue = {
  student: Student | null
  signIn: (studentId: string) => string | null
  signOut: () => void
}

export const StudentContext = createContext<StudentContextValue | null>(null)

export function useStudent(): StudentContextValue {
  const value = useContext(StudentContext)
  if (!value) {
    throw new Error('useStudent must be used inside StudentProvider')
  }
  return value
}