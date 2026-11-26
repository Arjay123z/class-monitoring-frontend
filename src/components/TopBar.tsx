import { Bell, CirclePlay, Monitor } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSession } from "../context/sessionContext";
import { notifications } from "../data/notification";
import './TopBar.css'

function TopBar() {
    const { session } = useSession()
    const navigate = useNavigate() 
    const pending = notifications.filter((n) => n,status === 'pending').length

    return (
        <div className="topbar">
            <div className="topbar-left">
                {session ? (
                    <>
                        <strong>{session.name}</strong>
                        <span className="topbar-chip">
                            <CirclePlay size={14} />
                            {session.type}
                        </span>
                        <span className="topbar-text">
                            {session.className}. {session.status}. Started by{' '}
                            {session.startedBy}
                        </span>
                    </>
                ) : (
                    <>
                    <strong>No active sessions</strong>
                    <span className="topbar-text">Class A</span>
                    </>
                )}
            </div>

            <div className="topbar-right">
                {session && (
                    <span className="topbar-chip">
                        <Monitor size={14} />
                        Monitoring active
                    </span>
                )}

                <button
                    type="button"
                    className="topbar-bell"
                    aria-label="Notifications"
                    onClick={() => navigate('./instructor/notification')}
                >
                    <Bell size={18} />
                    {session && pending > 0 && (
                        <span className="topbar-badge">{pending}</span>
                    )}
                </button>
            </div>
        </div>
    )
}

export default TopBar