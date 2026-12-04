import { useNavigate } from 'react-router-dom'
import { Lock, Monitor } from 'lucide-react'
import './StudentDesktop.css'

function WebsiteBlocked() {
  const navigate = useNavigate()

  return (
    <div className="wb">
      <div className="wb-tabs">
        <span className="wb-tab">
          <Lock size={11} /> games.example.com
        </span>
        <span className="dk-chip wb-chip">
          <Monitor size={12} /> Monitoring active
        </span>
      </div>
      <div className="wb-address">
        <Lock size={13} /> games.example.com
      </div>

      <div className="wb-body">
        <div className="wb-card">
          <Lock size={30} className="wb-lock" />
          <h1>Website blocked</h1>
          <p>
            games.example.com is not allowed for this session. Your
            instructor’s rules decide which websites you can open.
          </p>
          <button
            type="button"
            className="dk-ok"
            onClick={() => navigate('/student/desktop')}
          >
            Go back
          </button>
        </div>
      </div>
    </div>
  )
}

export default WebsiteBlocked