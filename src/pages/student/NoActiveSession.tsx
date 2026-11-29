import { MonitorOff } from 'lucide-react'
import './StudentPages.css'

function NoActiveSession() {
  return (
    <div className="sp-card">
      <MonitorOff size={36} className="sp-icon" />
      <h1>No active session</h1>
      <p>
        Your instructor has not started a session. Nothing on this computer is
        captured or monitored.
      </p>
    </div>
  )
}

export default NoActiveSession