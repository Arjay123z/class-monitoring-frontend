import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { CircleCheck, FileText, Info, Lock } from 'lucide-react'
import { useStudent } from '../../context/studentContext'
import './StudentExam.css'

const apps = [
  { name: 'code.exe', note: 'Opens the examination file' },
  { name: 'notepad.exe', note: 'Supporting application' },
]

function ExamWorkspace() {
  const navigate = useNavigate()
  const { student } = useStudent()
  const [opened, setOpened] = useState('')

  if (!student) return <Navigate to="/student" replace />

  return (
    <div className="ex-center">
      <div className="ex-card">
        <span className="ex-tag">
          <Lock size={11} /> Laboratory Examination
        </span>
        <h1>Examination workspace</h1>
        <p className="ex-sub">Midterm Exam. Freeze mode is on.</p>

        <h2>Examination material</h2>
        <div className="ex-item">
          <FileText size={16} className="ex-muted" />
          <div className="ex-text">
            <strong>midterm_exam.py</strong>
            <span>Opens in code.exe, which is on the allowed list</span>
          </div>
          <button
            type="button"
            className="ex-btn ex-btn-primary"
            onClick={() => setOpened('midterm_exam.py (in code.exe)')}
          >
            Open
          </button>
        </div>

        <h2>Allowed applications</h2>
        {apps.map((app) => (
          <div key={app.name} className="ex-item">
            <CircleCheck size={16} className="ex-blue" />
            <div className="ex-text">
              <strong>{app.name}</strong>
              <span>{app.note}</span>
            </div>
            <button
              type="button"
              className="ex-btn"
              onClick={() => setOpened(app.name)}
            >
              Open
            </button>
          </div>
        ))}

        {opened && (
          <p className="ex-opened" role="status">
            Opened {opened}. This is a prototype, so no real application starts.
          </p>
        )}

        <div className="ex-info">
          <Info size={14} />
          <span>
            Only these applications can be opened. Alt+Tab and Win+Tab are
            restricted. If you try another application, it is blocked and you
            get a warning. No computer is shut down.
          </span>
        </div>

        <button
          type="button"
          className="ex-btn ex-btn-primary ex-submit"
          onClick={() => navigate('/student/submit')}
        >
          Submit your file
        </button>
      </div>
    </div>
  )
}

export default ExamWorkspace