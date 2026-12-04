import { Navigate } from 'react-router-dom'
import { CircleCheck, CircleX, Clock, TriangleAlert } from 'lucide-react'
import { useAutosave } from '../../context/autosaveContext'
import { useStudent } from '../../context/studentContext'
import type { SaveStatus } from '../../data/savedFiles'
import './StudentAutosave.css'

const DEMO_FILE_ID = 'AS-001'

function LocalChip({ status }: { status: SaveStatus }) {
  if (status === 'local-failed') {
    return (
      <span className="as-chip as-red">
        <CircleX size={12} /> Local save failed
      </span>
    )
  }
  return (
    <span className="as-chip as-blue">
      <CircleCheck size={12} /> Saved locally
    </span>
  )
}

function ServerChip({ status }: { status: SaveStatus }) {
  if (status === 'synced') {
    return (
      <span className="as-chip as-green">
        <CircleCheck size={12} /> Synced
      </span>
    )
  }
  if (status === 'failed') {
    return (
      <span className="as-chip as-red">
        <CircleX size={12} /> Sync failed
      </span>
    )
  }
  if (status === 'local-failed') {
    return (
      <span className="as-chip as-dashed">
        <Clock size={12} /> Not sent
      </span>
    )
  }
  return (
    <span className="as-chip as-gray">
      <Clock size={12} /> Waiting to sync
    </span>
  )
}

function Autosave() {
  const { student } = useStudent()
  const { files, setStatus, retry } = useAutosave()

  if (!student) return <Navigate to="/student" replace />

  const mine = files.filter((f) => f.studentId === student.id)
  const localFailed = mine.find((f) => f.status === 'local-failed')
  const syncFailed = mine.find((f) => f.status === 'failed')
  const waiting = mine.find((f) => f.status === 'waiting')
  const retryTarget = localFailed ?? syncFailed
  const hasDemoFile = mine.some((f) => f.id === DEMO_FILE_ID)

  return (
    <div className="as-center">
      <div className="as-card">
        <h1>Auto-save</h1>
        <p className="as-sub">Working folder, Activity 1</p>

        {localFailed ? (
          <div className="as-banner as-banner-red">
            <CircleX size={16} />
            <div>
              <strong>Local save failed</strong>
              <p>
                The file could not be saved on this computer. Check the file
                and your storage, then try again.
              </p>
            </div>
          </div>
        ) : syncFailed ? (
          <div className="as-banner as-banner-red">
            <CircleX size={16} />
            <div>
              <strong>Sync failed</strong>
              <p>
                Your file is still saved on this computer. The transfer to the
                server failed. Try again.
              </p>
            </div>
          </div>
        ) : waiting ? (
          <div className="as-banner as-banner-orange">
            <TriangleAlert size={16} />
            <div>
              <strong>Waiting to sync</strong>
              <p>
                Your file is saved on this computer. It goes to the server when
                the connection returns.
              </p>
            </div>
          </div>
        ) : mine.length > 0 ? (
          <div className="as-banner as-banner-blue">
            <CircleCheck size={16} />
            <span>Your files are saved on this computer and on the server.</span>
          </div>
        ) : null}

        {retryTarget && (
          <button
            type="button"
            className="as-retry"
            onClick={() => retry(retryTarget.id)}
          >
            Try again
          </button>
        )}

        {mine.length === 0 ? (
          <p className="as-empty">
            No files in your working folder yet. Files you save there appear
            here.
          </p>
        ) : (
          <div className="as-table">
            <div className="as-row as-head">
              <span>File</span>
              <span>On this computer</span>
              <span>On the server</span>
            </div>
            {mine.map((f) => (
              <div key={f.id} className="as-row as-file">
                <span className="as-name">{f.name}</span>
                <span>
                  <LocalChip status={f.status} />
                </span>
                <span>
                  <ServerChip status={f.status} />
                </span>
              </div>
            ))}
          </div>
        )}

        <p className="as-note">
          Only eligible files in your working folder are saved.
        </p>
      </div>

      {hasDemoFile && (
        <div className="as-demo">
          <strong>Prototype demo: report_draft.docx</strong>
          <div>
            <button type="button" onClick={() => setStatus(DEMO_FILE_ID, 'synced')}>
              Synced
            </button>
            <button type="button" onClick={() => setStatus(DEMO_FILE_ID, 'waiting')}>
              Waiting to sync
            </button>
            <button type="button" onClick={() => setStatus(DEMO_FILE_ID, 'failed')}>
              Sync failed
            </button>
            <button
              type="button"
              onClick={() => setStatus(DEMO_FILE_ID, 'local-failed')}
            >
              Local save failed
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Autosave