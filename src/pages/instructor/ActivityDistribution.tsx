import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { CircleCheck, CircleX, Clock, Info, Send } from 'lucide-react'
import EmptyState from '../../components/EmptyState'
import { useSession } from '../../context/sessionContext'
import { workstations } from '../../data/workstations'
import { initialDeliveryRows } from '../../data/distribution'
import type { DeliveryRow } from '../../data/distribution'
import './ActivityDistribution.css'

function renderStatus(row: DeliveryRow) {
  if (row.status === 'delivered') {
    return (
      <span className="ad-chip ad-chip-green">
        <CircleCheck size={13} /> Delivered
      </span>
    )
  }
  if (row.status === 'sending') {
    return (
      <span className="ad-chip ad-chip-gray">
        <Clock size={13} /> Sending
      </span>
    )
  }
  if (row.status === 'failed') {
    return (
      <>
        <span className="ad-chip ad-chip-red">
          <CircleX size={13} /> Not delivered
        </span>
        <p className="ad-reason">{row.reason}</p>
      </>
    )
  }
  return (
    <span className="ad-chip ad-chip-dashed">
      <Clock size={13} /> Not sent yet
    </span>
  )
}

function ActivityDistribution() {
  const { session } = useSession()
  const [message, setMessage] = useState('')
  const [fileNames, setFileNames] = useState<string[]>([])
  const [fileKey, setFileKey] = useState(0)
  const [target, setTarget] = useState<'all' | 'selected'>('all')
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [rows, setRows] = useState<DeliveryRow[]>(initialDeliveryRows)
  const [error, setError] = useState('')

  function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? [])
    setFileNames(files.map((f) => f.name))
  }

  function toggle(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  function deliver(ids: string[]) {
    setRows((prev) =>
      prev.map((r) =>
        ids.includes(r.workstationId)
          ? { ...r, status: 'sending', reason: '', attempts: r.attempts + 1 }
          : r,
      ),
    )

    window.setTimeout(() => {
      setRows((prev) =>
        prev.map((r) => {
          if (!ids.includes(r.workstationId)) return r
          const ws = workstations.find((w) => w.id === r.workstationId)
          if (ws?.status === 'disconnected') {
            return { ...r, status: 'failed', reason: 'Workstation disconnected.' }
          }
          if (r.workstationId === 'PC-03' && r.attempts === 1) {
            return { ...r, status: 'failed', reason: 'The transfer failed.' }
          }
          return { ...r, status: 'delivered', reason: '' }
        }),
      )
    }, 1500)
  }

  function handleSend(event: FormEvent) {
    event.preventDefault()

    if (!message.trim() && fileNames.length === 0) {
      setError('Type a message or choose at least one file.')
      return
    }

    const ids =
      target === 'all' ? rows.map((r) => r.workstationId) : selectedIds
    if (ids.length === 0) {
      setError('Select at least one workstation.')
      return
    }

    setError('')
    deliver(ids)
    setMessage('')
    setFileNames([])
    setFileKey((k) => k + 1)
  }
  
  if (!session) {
    return (
      <div className="ad">
        <h1>Activity Distribution</h1>
        <p className="ad-subtitle">
          Send instructions and files to workstations over the local network.
        </p>
        <EmptyState
          icon={<Send size={28} />}
          title="No session is running"
          text="Materials are sent to workstations with a signed-in student during a session. Start a session first."
        />
      </div>
    )
  }
  
  return (
    <div className="ad">
      <h1>Activity Distribution</h1>
      <p className="ad-subtitle">
        Send instructions and files to workstations over the local network.
      </p>

      {!session && (
        <div className="ad-notice">
          <Info size={16} />
          <p>
            No session is running. Start a session in Sessions to send
            materials.
          </p>
        </div>
      )}

      <div className="ad-layout">
        <form className="ad-card" onSubmit={handleSend} noValidate>
          <label htmlFor="adMessage" className="ad-label">
            Instructions (text message)
          </label>
          <input
            id="adMessage"
            className="ad-input"
            placeholder="Type a message for students"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <label htmlFor="adFiles" className="ad-label">
            Files (any type)
          </label>
          <input
            key={fileKey}
            id="adFiles"
            type="file"
            multiple
            className="ad-file-input"
            onChange={handleFiles}
          />
          <label
            htmlFor="adFiles"
            className={
              fileNames.length > 0
                ? 'ad-input ad-file-label ad-file-filled'
                : 'ad-input ad-file-label'
            }
          >
            {fileNames.length > 0 ? fileNames.join(', ') : 'Choose files'}
          </label>

          <p className="ad-label">Send to</p>
          <label className="ad-radio">
            <input
              type="radio"
              name="adTarget"
              checked={target === 'all'}
              onChange={() => setTarget('all')}
            />
            All with a signed-in student
          </label>
          <label className="ad-radio">
            <input
              type="radio"
              name="adTarget"
              checked={target === 'selected'}
              onChange={() => setTarget('selected')}
            />
            Selected workstations
          </label>

          {target === 'selected' ? (
            <div className="ad-picks">
              {rows.map((r) => (
                <label key={r.workstationId} className="ad-pick">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(r.workstationId)}
                    onChange={() => toggle(r.workstationId)}
                  />
                  {r.workstationId}
                </label>
              ))}
            </div>
          ) : (
            <p className="ad-hint">
              {rows.map((r) => r.workstationId).join('  ')}
            </p>
          )}

          {error && <p className="ad-error">{error}</p>}

          <button type="submit" className="ad-primary" disabled={!session}>
            Send
          </button>
        </form>

        <section className="ad-status">
          <h2>Delivery status</h2>
          <div className="ad-table-wrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>Workstation</th>
                  <th>Student</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="ad-empty">
                      No workstation has a signed-in student.
                    </td>
                  </tr>
                ) : (
                  rows.map((r) => (
                    <tr key={r.workstationId}>
                      <td>{r.workstationId}</td>
                      <td>{r.studentName}</td>
                      <td>{renderStatus(r)}</td>
                      <td>
                        {r.status === 'failed' && (
                          <button
                            type="button"
                            className="ad-btn"
                            onClick={() => deliver([r.workstationId])}
                          >
                            Resend
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <p className="ad-hint">
            Delivered means the complete file was received. A failed delivery
            is never shown as delivered. A student who signs in later can still
            open the materials.
          </p>
        </section>
      </div>
    </div>
  )
}

export default ActivityDistribution