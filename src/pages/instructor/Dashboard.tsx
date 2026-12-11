import WorkstationCard from "../../components/WorkstationCard";
import { useState } from "react";
import { CircleX, Monitor, TriangleAlert } from "lucide-react";
import PreviewDialog from "../../components/PreviewDialog";
import type { Workstation } from "../../data/workstations";
import { useNavigate } from "react-router-dom";
import { useConflicts } from "../../context/conflictContext";
import { recentActivity } from "../../data/activity";
import { workstations } from "../../data/workstations";
import { useSession } from "../../context/sessionContext";
import { useStudent } from "../../context/studentContext";
import { THIS_WORKSTATION } from "../../data/studentClient";
import './Dashboard.css'
import { resetDemoData } from "../../utils/resetDemo";
import { useLab } from "../../context/labContext";


const rows = ['A', 'B', 'C', 'D'] as const
function Dashboard() {
    const { student } = useStudent()
    const { session } = useSession()
    const { classes, enrollments } = useLab()
    const classItem = classes.find((c) => c.name === session?.className)
    const labWorkstations: Workstation[] = workstations
        .map((w) => {
            // Only students enrolled in the session's class are shown.
            const enrolled =
                classItem !== undefined &&
                enrollments.some(
                    (e) =>
                        e.classId === classItem.id && e.studentId === w.studentNumber,
                )
            return w.studentNumber && !enrolled
                ? {
                    ...w,
                    studentName: null,
                    studentNumber: null,
                    activeApp: null,
                    ruleConflict: false,
                }
                : w
        })
        .map((w) =>
            w.id === THIS_WORKSTATION && student
                ? {
                    ...w,
                    studentName: student.name,
                    studentNumber: student.id,
                    activeApp: 'winword.exe',
                }
                : w,
        )

    const total = labWorkstations.length
    const connected = labWorkstations.filter((w) => w.status === 'connected').length
    const disconnected = total - connected

    const navigate = useNavigate()
    const { conflicts } = useConflicts()
    const isExam = session?.type === 'Laboratory Examination'
    const pendingItems = isExam
        ? []
        : conflicts.filter((c) => c.status === 'pending')
    const pending = pendingItems.length
    const [connectionLost, setConnectionLost] = useState(false)
    const [openWs, setOpenWs] = useState<Workstation | null>(null)
    const demo = (
        <div className="dash-demo">
            <span>Prototype demo controls:</span>
            <button type="button" onClick={() => setConnectionLost(!connectionLost)}>
                {connectionLost ? 'Restore connection' : 'Simulate connection loss'}
            </button>
            <button type="button" onClick={() => navigate('/instructor/signed-out')}>
                Simulate inactivity sign-out
            </button>
            <button type="button" onClick={() => navigate('/student')}>
                Open Student Client
            </button>
                        <button type="button" onClick={resetDemoData}>
                Reset demo data
            </button>
        </div>
    )
    if (!session) {
    return (
      <div className="dash">
        <h1 className="dash-title">Dashboard</h1>
        <p className="dash-subtitle">No session is running.</p>
        <div className="dash-card dash-empty">
          <h2>No active session</h2>
          <p className="dash-small">
            Start a session to see your workstations here.
          </p>
          <button
            type="button"
            className="dash-start"
            onClick={() => navigate('/instructor/sessions')}
          >
            Go to Sessions
          </button>
        </div>
        {demo}
      </div>
    )
  }

      if (connectionLost) {
        const known = labWorkstations.filter((w) => w.studentName)
        return (
            <div className="dash">
                <div className="dash-lost" role="alert">
                    <CircleX size={18} />
                    <div>
                        <strong>Connection to the server lost</strong>
                        <p>
                            Workstation status and previews may be out of date. Check the
                            network connection. This page reconnects automatically.
                        </p>
                    </div>
                </div>

                <h1 className="dash-title">Dashboard</h1>
                <p className="dash-subtitle">{session.className}. Your lab at a glance.</p>

                <div className="dash-unknown-grid">
                    {known.map((w) => (
                        <WorkstationCard key={w.id} workstation={w} unknown />
                    ))}
                </div>
                <p className="dash-small dash-lost-note">
                    The dashboard never shows an old preview as if it were live.
                </p>
                {demo}
            </div>
        )
    }

    return (
        <div className="dash">
            <h1 className="dash-title">Dashboard</h1>
            <p className="dash-subtitle">{session.className}. Your lab at a glance</p>

            <div className="dash-stats">
                <div className="dash-card dash-session-card">
                    <p className="dash-label">Session</p>
                    <h2>{session.name}</h2>
                    <p className="dash-small">
                        Type: {session.type}. Status: {session.status}
                    </p>
                </div>

                <div className="dash-card">
                    <p className="dash-label">
                        <span className="dot dot-green" /> Connected
                    </p>
                    <p className="dash-number">
                        {connected} <span>of {total}</span>
                    </p>
                    <p className="dash-small">workstations</p>
                </div>

                <div className="dash-card">
                    <p className="dash-label">
                        <span className="dot dot-gray" /> Disconnected
                    </p>
                    <p className="dash-number">
                        {disconnected} <span>of {total}</span>
                    </p>
                    <p className="dash-small">workstations</p>
                </div>

                <div className="dash-card">
                    <p className="dash-label">
                        <span className="dot dot-orange" /> Pending notifications
                    </p>
                    <p className="dash-number">{pending}</p>
                    <p className="dash-small">needs review</p>
                </div>
            </div>

            <div className="dash-body">
                <section className="dash-panel">
                    <div className="dash-desk">
                        <Monitor size={16} />
                        Front of room. Instructor desk
                    </div>

                    {rows.map((row) => (
                        <div key={row}>
                            <p className="dash-row-label">Row {row}</p>
                            <div className="dash-row">
                                {labWorkstations
                                    .filter((w) => w.row === row)
                                    .map((w) => (
                                        <WorkstationCard key={w.id} workstation={w} onOpen={setOpenWs} />
                                    ))}
                            </div>
                        </div>
                    ))}
                </section>

                <aside className="dash-side">
                    <section className="dash-card">
                        <h3>Needs attention ({pending})</h3>

                            {pendingItems.length === 0 ? (
                                <p className="dash-small">Nothing needs your attention.</p>
                            ) : (pendingItems.map((c) => (
                                <div key={c.id} className="dash-alert">
                                    <p className="dash-alert-title">
                                        <TriangleAlert size={16} /> Application Rule Conflict Detected
                                    </p>
                                    <p className="dash-alert-detail">
                                        {c.workstation}, {c.student}, {c.application}, {c.time}
                                    </p>
                                    <button
                                        type="button"
                                        className="dash-review"
                                        onClick={() => navigate('/instructor/notifications')}
                                    >
                                        Review
                                    </button>
                                </div>
                            ))
                        )}

                        <p className="dash-small dash-note">
                            A detected conflict is not proof of misconduct.
                        </p>
                    </section>

                    <section className="dash-card">
                        <h3>Recent activity</h3>

                        {recentActivity.length === 0 ? (
                            <p className="dash-small">No activity yet.</p>
                        ) : (
                            <ul className="dash-activity">
                                {recentActivity.map((a) => (
                                    <li key={a.id}>
                                        <span>{a.time}</span>
                                        <p>{a.text}</p>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                </aside>
            </div>

            {demo}

            {openWs && (
                <PreviewDialog workstation={openWs} onClose={() => setOpenWs(null)} />
            )}
        </div>
    )
}

export default Dashboard
