import WorkstationCard from "../../components/WorkstationCard";
import { Monitor, TriangleAlert } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useConflicts } from "../../context/conflictContext";
import { recentActivity } from "../../data/activity";
import { workstations } from "../../data/workstations";
import { useSession } from "../../context/sessionContext";
import './Dashboard.css'


const rows = ['A', 'B', 'C', 'D'] as const
function Dashboard() {
    const total = workstations.length
    const connected = workstations.filter((w) => w.status === 'connected').length
    const disconnected = total - connected
    const navigate = useNavigate()
    const { session } = useSession()
    const { conflicts } = useConflicts()
    const isExam = session?.type === 'Laboratory Examination'
    const pendingItems = isExam
        ? []
        : conflicts.filter((c) => c.status === 'pending')
    const pending = pendingItems.length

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
                                {workstations
                                    .filter((w) => w.row === row)
                                    .map((w) => (
                                        <WorkstationCard key={w.id} workstation={w} />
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
                            ) : (
                                                            pendingItems.map((c) => (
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
        </div>
    )
}

export default Dashboard