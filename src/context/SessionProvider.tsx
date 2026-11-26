import { useState } from 'react'
import type { ReactNode } from 'react'
import { currentSession } from '../data/sessions'
import type { Session } from '../data/sessions'
import { SessionContext } from './sessionContext'

export function SessionProvider({ children} : { children: ReactNode}) {
    const [session, setSession] = useState<Session | null>(currentSession)

    function startSession(name: string, type: Session['type']) {
        setSession({
            id: `SES-${Date.now()}`,
            name,
            type,
            status: 'Running',
            className: 'Class A',
            startedBy: 'Instructor A'
        })
    }

    function endSession() {
        setSession(null)
    }

    return (
        <SessionContext.Provider value={{ session, startSession, endSession}}>
            {children}
        </SessionContext.Provider>
    )
}