import { Navigate } from 'react-router-dom'
import { Info, Lock } from 'lucide-react'
import { useStudent } from '../../context/studentContext'
import './StudentMonitoring.css'

function FreezeMode() {
  const { student } = useStudent()
  if (!student) return <Navigate to="/student" replace />

  return (
    <div className="sm-center">
      <div className="sm-card">
        <span className="sm-tag">
          <Lock size={11} /> Laboratory Examination
        </span>
        <h1>Freeze mode is on</h1>
        <p className="sm-lead">
          Only the applications on the allowed list can be used during this
          examination. Alt+Tab and Win+Tab are restricted. If you try to open
          another application, it is blocked and you get a warning.
        </p>
        <p className="sm-small">
          Your workstation activity may be monitored during this session. Your
          instructor can see blocked attempts.
        </p>
        <div className="sm-info">
          <Info size={14} />
          <div>
            <strong>Examination workspace</strong>
            <p>
              Your examination file and the applications allowed for this
              examination are listed in the Examination workspace.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FreezeMode