import { useNavigate } from 'react-router-dom'
import { FileText } from 'lucide-react'
import { useSession } from '../../context/sessionContext'
import { useStudent } from '../../context/studentContext'
import { instructorMessage, materialFiles } from '../../data/materials'
import NoActiveSession from './NoActiveSession'
import SignInRequired from './SignInRequired'
import './StudentPages.css'

function Materials() {
  const navigate = useNavigate()
  const { session } = useSession()
  const { student } = useStudent()

  if (!student) {
    return (
      <SignInRequired
        title="Sign in to get your materials"
        text="You can see and open materials only after you sign in during a session."
      />
    )
  }

  if (!session) {
    return <NoActiveSession />
  }

  function handleOpen(name: string) {
    const text = `Prototype copy of ${name}\n`
    const blob = new Blob([text], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = name
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="sp-card">
      <h1>Materials</h1>
      <p className="sp-subtitle">{session.name}</p>

      <div className="sp-box">
        <h2>Message from your instructor</h2>
        <p>{instructorMessage}</p>
      </div>

      {materialFiles.map((file) => (
        <div key={file.id} className="sp-file-row">
          <span className="sp-file-name">
            <FileText size={16} />
            {file.name}
          </span>
          <button
            type="button"
            className="sp-btn"
            onClick={() => handleOpen(file.name)}
          >
            Open
          </button>
        </div>
      ))}

      <button
        type="button"
        className="sp-primary sp-go"
        onClick={() => navigate('/student/submit')}
      >
        Submit your work
      </button>
    </div>
  )
}

export default Materials