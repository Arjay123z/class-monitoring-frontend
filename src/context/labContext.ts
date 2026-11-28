import { createContext, useContext } from "react";
import type { ClassItem } from "../data/classes";
import type { Student } from "../data/students";
import type { Enrollment } from "../data/enrollments";

export type LabContextValue = {
    classes: ClassItem[]
    students: Student[]
    enrollments: Enrollment[]
    selectedClass: ClassItem | null
    selectClass: (id: string) => void
    createClass: (name: string) => ClassItem
    renameClass: (id: string, name: string) => void
    enrollStudent: (classId: string, studentId: string) => void
    removeEnrollment: (classId: string, studentId: string) =>  void
    addStudent: (id: string, name: string) => void
    renameStudent: (id: string, name: string) => void
    setStudentActive: (id: string, active: boolean) => void
}

export const LabContext = createContext<LabContextValue | null>(null)

export function useLab(): LabContextValue {
    const value = useContext(LabContext)
    if (!value) {
        throw new Error('useLab must be used inside LabProvider')
    }
    return value
}