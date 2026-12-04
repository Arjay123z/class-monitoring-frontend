import { Navigate, useNavigate } from 'react-router-dom'
import { CircleCheck } from 'lucide-react'
import { useStudent } from '../../context/studentContext'
import './StudentMonitoring.css'

function Reconnected() {
  const navigate = useNavigate()
  const { student } = useStudent()
  if (!student) return <Navigate to="/student" replace />

  return (
    <div className="sm-center">
      <div className="sm-card">
        <CircleCheck size={30} className="sm-blue" />
        <h1>Reconnected</h1>
        <p className="sm-lead">
          This computer reached the server again. Events and files that were
          waiting are being sent now.
        </p>
        <button
          type="button"
          className="sm-btn sm-btn-outline"
          onClick={() => navigate('/student/materials')}
        >
          Back
        </button>
      </div>
    </div>
  )
}

export default Reconnected