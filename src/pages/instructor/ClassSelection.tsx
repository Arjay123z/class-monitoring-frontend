import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { getSessionId } from "../../services/sessions";
import { useLab } from "../../context/labContext";
import { useSession } from "../../context/sessionContext";
import './InstructorLogin.css'
import './ClassSelection.css'

function ClassSelection() {
    const navigate = useNavigate()
    const instructorId = getSessionId()
    const { classes, enrollments, selectClass } = useLab()
    const { session } = useSession()
    const items = classes.filter((c) => c.instructorId === instructorId)
    const [picked, setPicked] = useState<string | null>(null)

    function countFor(classId: string) {
        return enrollments.filter((e) => e.classId === classId).length
    }

    useEffect(() => {
        if (!instructorId) {
            navigate('/instructor/login')
        }
    }, [instructorId, navigate])

    function renderContent() {
        if (items.length === 0) {
            return (
                <>
                    <h2>No classes yet</h2>
                    <BookOpen size={28} className="class-empty-icon" />
                    <p className="class-intro">
                    Create your first class to start a session and enroll students.
                    </p>
                    <button
                        type="button"
                        className="login-button class-create"
                        onClick={() => navigate('/instructor/classes')}
                    >
                        Create class
                    </button>
                </>
            )
        }
        return (
            <>
                <h2>Select a class</h2>
                <p className="class-intro">
                    Pick the class whose session you want to manage. You see only your
                    own classes.
                </p>

                {items.map((c) => {
                    const blocked = session !== null && session.className !== c.name
                    return (
                        <div key={c.id} className="class-row">
                            <div>
                                <strong>{c.name}</strong>
                                <p>
                                    {countFor(c.id)} students enrolled
                                    {blocked
                                        ? `. A session is running for ${session?.className}. End it to open this class.`
                                        : ''}
                                </p>
                            </div>
                            <button
                                type="button"
                                className={picked === c.id ? 'class-open class-picked' : 'class-open'}
                                disabled={blocked}
                                onClick={() => setPicked(c.id)}
                            >
                                {picked === c.id ? 'Selected' : 'Select'}
                            </button>
                        </div>
                    )
                })}

                <div className="class-actions">
                    <button
                        type="button"
                        className="class-create-btn"
                        onClick={() => navigate('/instructor/classes')}
                    >
                        Create class
                    </button>
                    <button
                        type="button"
                        className="class-continue"
                        disabled={picked === null}
                        onClick={() => {
                            if (picked === null) return
                            selectClass(picked)
                            navigate('/instructor/dashboard')
                        }}
                    >
                        Continue to dashboard
                    </button>
                </div>
                <p className="class-hint">
                    Select a class, then continue to the dashboard. You can also
                    create a new class here.
                </p>
            </>
        )
    }
    
    return (
        <div className="login-page">
            <aside className="login-brand">
                <img className="login-seal" src="/seal.png" alt="MSU-Naawan seal" />
                <h1>CBIT Lab Monitor</h1>
                <p className="login-system">
                    Class Monitoring and Management System for the Computer Laboratory
                </p>
                <p className="login-college">
                    College of Business and Information Technology
                </p>

                <div className="login-grid">
                    <div className="login-grid-bar" />
                    <div className="login-grid-cells">
                        {Array.from({length:12}).map((_, i) => (
                            <div key ={i} className="login-grid-cell" />
                        ))}
                    </div>
                </div>

                <p className="login-note">
                    Works on the laboratory network. No internet needed.
                </p>
            </aside>

            <main className="login-main">
                <div className="login-card">{renderContent()}</div>
            </main>
        </div>
    )
}


export default ClassSelection