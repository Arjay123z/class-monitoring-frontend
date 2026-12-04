import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Monitor, TriangleAlert } from 'lucide-react'
import { nowTime } from '../../utils/time'
import './StudentDesktop.css'

type Popup = 'warning' | 'blocked' | null

const icons = [
  { name: 'Documents', color: '#C49A3A' },
  { name: 'Browser', color: '#5b7099' },
  { name: 'Notes', color: '#8fa3c7' },
  { name: 'Editor', color: '#3a4f78' },
  { name: 'Photos', color: '#dde4f1' },
  { name: 'Recycle Bin', color: '#8a94a8' },
]

function StudentDesktop() {
  const navigate = useNavigate()
  const [popup, setPopup] = useState<Popup>(null)

  return (
    <div className="dk">
      <span className="dk-chip">
        <Monitor size={12} /> Monitoring active
      </span>

      <div className="dk-icons">
        {icons.map((icon) => (
          <div key={icon.name} className="dk-icon">
            <span style={{ background: icon.color }} />
            {icon.name}
          </div>
        ))}
      </div>

      {popup === 'warning' && (
        <div className="dk-window">
          <div className="dk-window-bar">game.exe</div>
          <div className="dk-window-body">
            <span className="dk-window-dot" />
          </div>
        </div>
      )}

      <div className="dk-demo">
        <strong>Prototype demo</strong>
        <button type="button" onClick={() => setPopup('warning')}>
          Instructor warning
        </button>
        <button type="button" onClick={() => setPopup('blocked')}>
          Blocked application
        </button>
        <button type="button" onClick={() => navigate('/student/website-blocked')}>
          Blocked website
        </button>
        <button type="button" onClick={() => navigate('/student/freeze')}>
          Freeze mode
        </button>
        <button type="button" onClick={() => navigate('/student/server-unavailable')}>
          Server unavailable
        </button>
        <button type="button" onClick={() => navigate('/student/materials')}>
          Back to student client
        </button>
      </div>

      {popup && (
        <div className="dk-popup" role="alertdialog" aria-modal="true">
          <h2>
            <TriangleAlert size={18} />
            {popup === 'warning'
              ? 'Warning from your instructor'
              : 'Not allowed during this examination'}
          </h2>

          {popup === 'warning' ? (
            <>
              <p>
                Your instructor has issued a warning about an application
                running on this computer: game.exe.
              </p>
              <p>Please follow the rules for this session.</p>
            </>
          ) : (
            <>
              <p>game.exe cannot be opened during this examination.</p>
              <p>Use only the applications your instructor allowed.</p>
              <p className="dk-small">
                Your instructor can see this attempt. No computer is shut down.
              </p>
            </>
          )}

          <button type="button" className="dk-ok" onClick={() => setPopup(null)}>
            {popup === 'warning' ? 'I understand' : 'OK'}
          </button>
        </div>
      )}

      <div className="dk-taskbar">
        <span className="dk-start" />
        <span className="dk-search" />
        <span className="dk-clock">{nowTime()}</span>
      </div>
    </div>
  )
}

export default StudentDesktop