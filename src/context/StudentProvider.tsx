import type { ReactNode } from 'react'
import { useLab } from './labContext'
import { useSession } from './sessionContext'
import { StudentContext } from './studentContext'
import { workstations } from '../data/workstations'
import { THIS_WORKSTATION } from '../data/studentClient'
import type { Student } from '../data/students'
import { usePersistentState } from '../hooks/usePersistentState'

export function StudentProvider({ children }: { children: ReactNode }) {
  const { students, enrollments, classes } = useLab()
  const { session } = useSession()
    const [student, setStudent] = usePersistentState<Student | null>('student', null)
  function signIn(rawId: string): string | null {
    const id = rawId.trim().toUpperCase()
    const found = students.find((s) => s.id === id)

    if (!found) {
      return 'Student account not recognized. Check the ID and try again, or ask your instructor to check your account.'
    }

    if (!found.active) {
      return 'This student account is deactivated, so it cannot sign in. Ask your instructor to reactivate it.'
    }

    if (student && student.id !== found.id) {
      return `This workstation is already in use by ${student.name}. Sign out first, or use another computer.`
    }

    const elsewhere = workstations.find(
      (w) => w.studentNumber === found.id && w.id !== THIS_WORKSTATION,
    )
    if (elsewhere) {
      return `This account is already signed in on ${elsewhere.id}. Sign out there, or ask your instructor.`
    }

    const classItem = classes.find((c) => c.name === session?.className)
    const enrolled =
      classItem !== undefined &&
      enrollments.some(
        (e) => e.classId === classItem.id && e.studentId === found.id,
      )
    if (!enrolled) {
      return 'You are not enrolled in this class, so you cannot join this session. Ask your instructor to enroll you.'
    }

    setStudent(found)
    return null
  }

  function signOut() {
    setStudent(null)
  }

  return (
    <StudentContext.Provider value={{ student, signIn, signOut }}>
      {children}
    </StudentContext.Provider>
  )
}