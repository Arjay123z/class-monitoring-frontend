import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { initialClasses } from "../data/classes";
import type { ClassItem } from "../data/classes";
import { initialStudents } from "../data/students";
import type { Student } from "../data/students";
import { initialEnrollments } from "../data/enrollments";
import type { Enrollment } from "../data/enrollments";
import { getSessionId } from "../services/sessions";
import { LabContext } from "./labContext";
import { usePersistentState } from "../hooks/usePersistentState";

export function LabProvider({ children}: {children: ReactNode}) {
    const [classes, setClasses] = usePersistentState<ClassItem[]>('classes', initialClasses)
    const [students, setStudents] = usePersistentState<Student[]>('students', initialStudents)
    const [enrollments, setEnrollments] = usePersistentState<Enrollment[]>('enrollments', initialEnrollments)
    const [selectedClassId, setSelectedClassId] = useState<string | null>('CLS-001',)
    

    // Re-read the signed-in instructor when the route changes (login / sign out).
    const { pathname } = useLocation()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const instructorId = useMemo(() => getSessionId(), [pathname])
    const selectedClass =
        classes.find(
            (c) => c.id === selectedClassId && c.instructorId === instructorId,
        ) ?? null

    function selectClass(id: string) {
        setSelectedClassId(id)
    }

    function createClass (name: string): ClassItem {
        const newClass: ClassItem = {
            id: `CLS-${String(classes.length + 1).padStart(3, '0')}`,
            name,
            instructorId: getSessionId() ?? '',
        }
        setClasses([...classes, newClass])
        return newClass
    }

    function renameClass(id: string, name: string) {
        setClasses(classes.map((c) => (c.id === id ? {...c, name}: c)))
    }

    function enrollStudent(classId: string, studentId: string) {
        const already = enrollments.some(
            (e) => e.classId === classId && e.studentId === studentId,
        )
        if (already) return
        setEnrollments([...enrollments, {classId, studentId}])
    }

    function removeEnrollment(classId: string, studentId: string) {
        setEnrollments(
            enrollments.filter(
                (e) => !(e.classId === classId && e.studentId === studentId),
            ),
        )
    }

      function addStudent(id: string, name: string) {
    setStudents([...students, { id, name, active: true }])
  }

    function renameStudent(id: string, name: string) {
        setStudents(students.map((s) => (s.id === id ? { ...s, name } : s)))
    }

    function setStudentActive(id: string, active: boolean) {
        setStudents(students.map((s) => (s.id === id ? { ...s, active } : s)))
    }

    return (
        <LabContext.Provider
            value={{
                classes,
                students,
                enrollments,
                selectedClass,
                selectClass,
                createClass,
                renameClass,
                enrollStudent,
                removeEnrollment,
                 addStudent,
                renameStudent,
                setStudentActive,
            }}
        >
            {children}
        </LabContext.Provider>
    )
}