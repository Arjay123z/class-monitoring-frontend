import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Clock } from 'lucide-react'
import { clearSession } from '../../services/sessions'
import './SignedOut.css'

function SignedOut() {
  const navigate = useNavigate()

  useEffect(() => {
    clearSession()
  }, [])

  return (
    <div className="so">
      <div className="so-card" role="alertdialog" aria-labelledby="soTitle">
        <h1 id="soTitle">
          <Clock size={22} /> You were signed out
        </h1>
        <p>
          You were signed out because you were inactive. Your running session
          continues. Sign in again to return.
        </p>
        <div className="so-actions">
          <button
            type="button"
            className="so-btn"
            onClick={() =>
              navigate('/instructor/login', { state: { expired: true } })
            }
          >
            Sign in again
          </button>
        </div>
      </div>
    </div>
  )
}

export default SignedOut