import { useState } from 'react'
import { CircleCheck, CirclePlay, Lock, TriangleAlert } from 'lucide-react'
import { useSession } from '../../context/sessionContext'
import { ruleKeyFor } from '../../data/rules'
import type { RuleSetType } from '../../data/rules'
import RulesEditor from './RulesEditor'
import './ApplicationRules.css'

function ApplicationRules() {
  const { session } = useSession()
  const [pickedKey, setPickedKey] = useState<RuleSetType>('activity')
  const [saved, setSaved] = useState(false)

  const ruleKey: RuleSetType = session ? ruleKeyFor(session.type) : pickedKey
  const locked = session?.type === 'Laboratory Examination'
  const isExam = ruleKey === 'examination'
  const typeLabel = isExam ? 'Laboratory Examination' : 'Laboratory Activity'

  function pick(key: RuleSetType) {
    setPickedKey(key)
    setSaved(false)
  }

  return (
    <div className="ar">
      <h1>Application Rules</h1>
      <p className="ar-subtitle">
        Set the application and website rules for a session.
      </p>

      {locked && (
        <div className="ar-banner ar-banner-warn">
          <TriangleAlert size={16} />
          <p>This examination is running, so its rules are locked.</p>
        </div>
      )}

      {!locked && saved && (
        <div className="ar-banner ar-banner-ok">
          <CircleCheck size={16} />
          <p>
            {session
              ? 'Rules saved. Participating workstations receive them now.'
              : 'Rules saved. They apply to the next session of this type.'}
          </p>
        </div>
      )}

      <div className="ar-layout">
        <div className="ar-main">
          <div className="ar-typeline">
            <span className="ar-type-chip">
              {isExam ? <Lock size={13} /> : <CirclePlay size={13} />}
              {typeLabel}
            </span>
            {session ? (
              <span>
                {session.name}. The session type is fixed once a session
                starts.
              </span>
            ) : (
              <span>
                No session is running. Rules saved here apply to the next
                session of this type.
              </span>
            )}
          </div>

          {!session && (
            <div className="ar-toggle">
              <button
                type="button"
                className={pickedKey === 'activity' ? 'ar-tab ar-tab-on' : 'ar-tab'}
                onClick={() => pick('activity')}
              >
                Laboratory Activity
              </button>
              <button
                type="button"
                className={
                  pickedKey === 'examination' ? 'ar-tab ar-tab-on' : 'ar-tab'
                }
                onClick={() => pick('examination')}
              >
                Laboratory Examination
              </button>
            </div>
          )}

          <RulesEditor
            key={ruleKey}
            ruleKey={ruleKey}
            locked={locked}
            onSaved={() => setSaved(true)}
          />
        </div>

        <aside className="ar-side">
          <section className="ar-card">
            <h3>How rules work</h3>
            <p>
              A running application is a violation when it is on a blocklist,
              or when it is not on an allowlist. The Student Client blocks
              launching a violating application, and checks applications that
              are already running when a session starts or a student signs in.
              Rules apply to all participating workstations. A detected
              conflict is not proof of misconduct.
            </p>
          </section>
          <section className="ar-card">
            <h3>Websites</h3>
            <p>
              Website rules apply in Google Chrome, Microsoft Edge, Brave, and
              Mozilla Firefox on the pilot laboratory computers.
            </p>
          </section>
        </aside>
      </div>
    </div>
  )
}

export default ApplicationRules