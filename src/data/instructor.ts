import { STORAGE_PREFIX } from '../hooks/usePersistentState'

export type Instructor = {
    id: string
    fullName: string
    username: string
    password: string
}

const KEY = STORAGE_PREFIX + 'instructors'

const seed: Instructor[] = [
    {
        id: 'INS-001',
        fullName:   'Instructor A',
        username:   'instructor.a',
        password:   'password123',
    },
]

function load(): Instructor[] {
    try {
        const raw = localStorage.getItem(KEY)
        if (raw) {
            const saved = JSON.parse(raw) as Instructor[]
            if (Array.isArray(saved) && saved.length > 0) return saved
        }
    } catch {
        // storage blocked or broken data: use the demo account
    }
    return seed.map((i) => ({ ...i }))
}

function save() {
    try {
        localStorage.setItem(KEY, JSON.stringify(instructors))
    } catch {
        // storage full or blocked: ignore
    }
}

export const instructors: Instructor[] = load()

export function addInstructor(
    fullName: string,
    username: string,
    password: string,
): Instructor{
    const newInstructor: Instructor = {
        id: `INS-${String(instructors.length + 1).padStart(3, '0')}`,
        fullName,
        username,
        password,
    }
    instructors.push(newInstructor)
    save()
    return newInstructor
}

export function findInstructor(id: string | null): Instructor | undefined {
    return instructors.find((i) => i.id === id)
}