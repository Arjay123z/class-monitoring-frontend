import { useState } from 'react'
import { eventRecords } from '../../data/events'
import type { SessionOption } from '../../data/events'

type Props = {
  session: SessionOption
}

function SessionEvents({ session }: Props) {
  const [selectedId, setSelectedId] = useState('')

  const events = eventRecords.filter((e) => e.sessionId === session.id)
  const selected = events.find((e) => e.id === selectedId) ?? null

  if (events.length === 0) {
    return (
      <div className="er-empty">
        <h2>No events recorded</h2>
        <p>No events were recorded for this session.</p>
      </div>
    )
  }

  return (
    <div className="er-layout">
      <div className="er-table-wrap">
        <table className="er-table">
          <thead>
            <tr>
              <th>Detected</th>
              <th>Workstation</th>
              <th>Student</th>
              <th>Event</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {events.map((e) => (
              <tr
                key={e.id}
                className={e.id === selectedId ? 'er-row-on' : undefined}
              >
                <td>{e.detected}</td>
                <td>{e.workstation ?? 'None'}</td>
                <td>{e.student ?? 'None'}</td>
                <td>{e.label}</td>
                <td>
                  <button
                    type="button"
                    className="er-btn er-btn-small"
                    onClick={() => setSelectedId(e.id)}
                  >
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <aside className="er-side">
        <h3>Event details</h3>
        {selected ? (
          <>
            <dl className="er-facts">
              <div>
                <dt>Event type</dt>
                <dd>{selected.kind}</dd>
              </div>
              <div>
                <dt>Detected</dt>
                <dd>{selected.detected}</dd>
              </div>
              <div>
                <dt>Recorded by server</dt>
                <dd>{selected.recorded ?? 'Unavailable'}</dd>
              </div>
              <div>
                <dt>Session</dt>
                <dd>{session.name}</dd>
              </div>
              <div>
                <dt>Workstation</dt>
                <dd>{selected.workstation ?? 'Unavailable'}</dd>
              </div>
              <div>
                <dt>Student</dt>
                <dd>{selected.student ?? 'Unavailable'}</dd>
              </div>
              <div>
                <dt>Details</dt>
                <dd>{selected.details ?? 'Unavailable'}</dd>
              </div>
              <div>
                <dt>Screen at that time</dt>
                <dd>Unavailable</dd>
              </div>
            </dl>
            <p className="er-small">
              Screen previews are not stored. Fields with no data read
              “Unavailable”. Nothing is filled in.
            </p>
          </>
        ) : (
          <p className="er-small">Choose Details on an event to see it here.</p>
        )}
      </aside>
    </div>
  )
}

export default SessionEvents