import { useEffect } from 'react'
import { CircleCheck, MonitorOff, TriangleAlert } from 'lucide-react'
import type { Workstation } from '../data/workstations'
import './PreviewDialog.css'

type Props = {
  workstation: Workstation
  onClose: () => void
}

function PreviewDialog({ workstation: w, onClose }: Props) {
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  const disconnected = w.status === 'disconnected'

  return (
    <div className="pd-overlay" onClick={onClose}>
      <div
        className="pd-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdTitle"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pd-head">
          <h2 id="pdTitle">
            {w.id}: {w.studentName} ({w.studentNumber})
          </h2>
          <div className="pd-badges">
            {disconnected ? (
              <span className="pd-badge pd-badge-off">
                <MonitorOff size={13} /> Disconnected
              </span>
            ) : (
              <span className="pd-badge pd-badge-on">
                <CircleCheck size={13} /> Connected
              </span>
            )}
            {w.ruleConflict && (
              <span className="pd-badge pd-badge-warn">
                <TriangleAlert size={13} /> Rule conflict
              </span>
            )}
          </div>
        </div>

        <div className="pd-screen">
          <div className="pd-window">
            <div className="pd-window-bar">{w.activeApp ?? 'No application'}</div>
            <div className="pd-window-body">
              <span className="pd-dot" />
            </div>
          </div>
          <div className="pd-taskbar">
            <span className="pd-start" />
            <span className="pd-search" />
            <span className="pd-icon" />
            <span className="pd-icon" />
            <span className="pd-icon" />
          </div>
        </div>

        <p className="pd-note">
          Live preview. It refreshes at least every 2 seconds and is not
          stored. If the workstation disconnects, this view says so instead of
          showing an old image.
        </p>

        <div className="pd-actions">
          <button type="button" className="pd-close" onClick={onClose} autoFocus>
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default PreviewDialog