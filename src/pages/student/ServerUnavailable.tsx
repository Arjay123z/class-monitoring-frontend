import { Navigate, useNavigate } from 'react-router-dom'
import { MonitorOff } from 'lucide-react'
import { useStudent } from '../../context/studentContext'
import './StudentMonitoring.css'

function ServerUnavailable() {
  const navigate = useNavigate()
  const { student } = useStudent()
  if (!student) return <Navigate to="/student" replace />

  return (
    <div className="sm-center">
      <div className="sm-card">
        <MonitorOff size={30} className="sm-orange" />
        <h1>Server unavailable</h1>
        <p className="sm-lead">
          This computer cannot reach the server. Check the connection and try
          again. The session rules keep applying here, and your files stay on
          this computer until the connection returns.
        </p>
        <button
          type="button"
          className="sm-btn"
          onClick={() => navigate('/student/reconnected')}
        >
          Try again
        </button>
      </div>
    </div>
  )
}

export default ServerUnavailable