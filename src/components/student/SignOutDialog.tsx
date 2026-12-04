import { useEffect, useState } from 'react'
import { CircleX, Clock, FileText } from 'lucide-react'
import type { SavedFile } from '../../data/savedFiles'
import './SignOutDialog.css'

type Props = {
  files: SavedFile[]
  onCancel: () => void
  onSignOut: () => void
  onSyncNow: () => void
}

function SignOutDialog({ files, onCancel, onSignOut, onSyncNow }: Props) {
  const [syncing, setSyncing] = useState(false)

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onCancel])

  const hasFiles = files.length > 0
  const one = files.length === 1

  function handleSync() {
    setSyncing(true)
    window.setTimeout(onSyncNow, 1200)
  }

  return (
    <div className="sd-overlay">
      <div
        className="sd-card"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="sdTitle"
      >
        <h2 id="sdTitle">
          {hasFiles
            ? 'Sign out with files waiting to sync?'
            : 'Sign out of this computer?'}
        </h2>

        {hasFiles ? (
          <>
            <ul className="sd-files">
              {files.map((f) => (
                <li key={f.id}>
                  <span className="sd-file">
                    <FileText size={16} />
                    {f.name}
                  </span>
                  <span className="sd-chip">
                    {f.status === 'failed' ? (
                      <>
                        <CircleX size={12} /> Sync failed
                      </>
                    ) : (
                      <>
                        <Clock size={12} /> Waiting to sync
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p>
              {one ? `${files[0].name} is` : 'These files are'} saved on this
              computer but {one ? 'is' : 'are'} not on the server yet. Sync{' '}
              {one ? 'it' : 'them'} before you sign out. If you sign out now,{' '}
              {one ? 'the file stays' : 'the files stay'} on this computer,
              locked to your account. The next student cannot open{' '}
              {one ? 'it' : 'them'}, and {one ? 'it syncs' : 'they sync'} when
              you sign in again or the connection returns.
            </p>
          </>
        ) : (
          <p>
            All your files are saved on the server. You will need to sign in
            again to get your materials or to submit your work. Monitoring
            stops when you sign out.
          </p>
        )}

        <div className="sd-actions">
          <button
            type="button"
            className="sd-btn"
            onClick={onCancel}
            disabled={syncing}
          >
            Cancel
          </button>
          {hasFiles ? (
            <>
              <button
                type="button"
                className="sd-btn"
                onClick={onSignOut}
                disabled={syncing}
              >
                Sign out anyway
              </button>
              <button
                type="button"
                className="sd-btn sd-btn-primary"
                onClick={handleSync}
                disabled={syncing}
              >
                {syncing ? 'Syncing…' : 'Sync now'}
              </button>
            </>
          ) : (
            <button type="button" className="sd-btn sd-btn-primary" onClick={onSignOut}>
              Sign out
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default SignOutDialog