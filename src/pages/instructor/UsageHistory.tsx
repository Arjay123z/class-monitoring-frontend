import { useState } from 'react'
import { Info } from 'lucide-react'
import { usageRecords } from '../../data/events'

const PERIODS = [
  { value: 'all', label: 'All', days: Infinity },
  { value: 'today', label: 'Today', days: 0 },
  { value: 'week', label: 'Last 7 days', days: 7 },
  { value: 'month', label: 'Last 30 days', days: 30 },
]

const WORKSTATION_PATTERN = /^pc-\d{2}$/i

function UsageHistory() {
  const [workstation, setWorkstation] = useState('PC-01')
  const [period, setPeriod] = useState('all')

  const text = workstation.trim()
  const error =
    text && !WORKSTATION_PATTERN.test(text)
      ? 'Use the format PC-01.'
      : ''

  const maxDays = PERIODS.find((p) => p.value === period)?.days ?? Infinity

  const records = usageRecords.filter(
    (r) =>
      (!text || r.workstation.toLowerCase() === text.toLowerCase()) &&
      r.daysAgo <= maxDays,
  )

  return (
    <div>
      <div className="er-filters">
        <div className="er-field">
          <label htmlFor="erWs">Workstation</label>
          <input
            id="erWs"
            className={error ? 'er-input er-input-error' : 'er-input'}
            placeholder="PC-01"
            value={workstation}
            onChange={(e) => setWorkstation(e.target.value)}
          />
          {error && <p className="er-error">{error}</p>}
        </div>
        <div className="er-field">
          <label htmlFor="erPeriod">Period</label>
          <select
            id="erPeriod"
            className="er-input"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            {PERIODS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!error &&
        (records.length === 0 ? (
          <div className="er-empty er-empty-left">
            <h2>No records found</h2>
            <p>No sign-ins are recorded for this workstation and period.</p>
          </div>
        ) : (
          <div className="er-table-wrap er-usage">
            <table className="er-table">
              <thead>
                <tr>
                  <th>Workstation</th>
                  <th>Account recorded</th>
                  <th>Signed in</th>
                  <th>Signed out</th>
                </tr>
              </thead>
              <tbody>
                {records.map((r) => (
                  <tr key={r.id}>
                    <td>{r.workstation}</td>
                    <td>{r.account}</td>
                    <td>{r.signedIn}</td>
                    <td>{r.signedOut}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}

      <div className="er-note">
        <Info size={16} />
        <p>
          This lists the accounts recorded on a workstation. It does not prove
          who was physically using it, or who caused any damage.
        </p>
      </div>
    </div>
  )
}

export default UsageHistory