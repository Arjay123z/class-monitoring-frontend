import { useState } from 'react'
import type { FormEvent } from 'react'
import { CircleCheck } from 'lucide-react'
import { useRules } from '../../context/rulesContext'
import type { RuleMode, RuleSetType } from '../../data/rules'

type Props = {
  ruleKey: RuleSetType
  locked: boolean
  onSaved: () => void
}

type TableProps = {
  head: string
  items: string[]
  ruleText: string
  locked: boolean
  emptyText: string
  onRemove: (item: string) => void
}

const APP_PATTERN = /^[a-z0-9_.-]+\.[a-z0-9]+$/
const SITE_PATTERN = /^([a-z0-9-]+\.)+[a-z]{2,}$/

function RuleTable({ head, items, ruleText, locked, emptyText, onRemove }: TableProps) {
  return (
    <div className="ar-table-wrap">
      <table className="ar-table">
        <thead>
          <tr>
            <th>{head}</th>
            <th>Rule</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan={3} className="ar-empty">
                {emptyText}
              </td>
            </tr>
          ) : (
            items.map((item) => (
              <tr key={item}>
                <td>{item}</td>
                <td>{ruleText}</td>
                <td>
                  <button
                    type="button"
                    className="ar-btn"
                    disabled={locked}
                    onClick={() => onRemove(item)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

function RulesEditor({ ruleKey, locked, onSaved }: Props) {
  const { rules, saveRules } = useRules()
  const [mode, setMode] = useState<RuleMode>(rules[ruleKey].mode)
  const [apps, setApps] = useState<string[]>(rules[ruleKey].apps)
  const [websites, setWebsites] = useState<string[]>(rules[ruleKey].websites)
  const [appInput, setAppInput] = useState('')
  const [siteInput, setSiteInput] = useState('')
  const [appError, setAppError] = useState('')
  const [siteError, setSiteError] = useState('')
  const [saveError, setSaveError] = useState('')

  const isExam = ruleKey === 'examination'
  const ruleText = mode === 'blocklist' ? 'Not allowed' : 'Allowed'

  const modeOptions: { value: RuleMode; label: string; text: string }[] = isExam
    ? [
        {
          value: 'allowlist',
          label: 'Allowlist',
          text: 'An examination uses one application allowlist. Any other application is a violation. Include an application that can open the examination file.',
        },
      ]
    : [
        {
          value: 'allowlist',
          label: 'Allowlist',
          text: 'Only the listed applications are allowed. Any other application is a violation.',
        },
        {
          value: 'blocklist',
          label: 'Blocklist',
          text: 'The listed applications are not allowed. Anything else is fine.',
        },
      ]

  function addApp() {
    const value = appInput.trim().toLowerCase()
    if (!value) {
      setAppError('Enter an application file name.')
      return
    }
    if (!APP_PATTERN.test(value)) {
      setAppError('Include the extension, for example game.exe.')
      return
    }
    if (apps.includes(value)) {
      setAppError('This application is already in the list.')
      return
    }
    setApps([...apps, value])
    setAppInput('')
    setAppError('')
  }

  function addSite() {
    const value = siteInput.trim().toLowerCase()
    if (!value) {
      setSiteError('Enter a website address.')
      return
    }
    if (value.includes('://')) {
      setSiteError('Enter the address without http://.')
      return
    }
    if (!SITE_PATTERN.test(value)) {
      setSiteError('Enter a valid address, for example games.example.com.')
      return
    }
    if (websites.includes(value)) {
      setSiteError('This website is already in the list.')
      return
    }
    setWebsites([...websites, value])
    setSiteInput('')
    setSiteError('')
  }

  function handleSave(event: FormEvent) {
    event.preventDefault()
    if (isExam && apps.length === 0) {
      setSaveError(
        'Add at least one application that can open the examination file.',
      )
      return
    }
    setSaveError('')
    saveRules(ruleKey, { mode, apps, websites })
    onSaved()
  }

  return (
    <form onSubmit={handleSave} noValidate>
      <div className="ar-modes">
        {modeOptions.map((option) => (
          <label
            key={option.value}
            className={
              mode === option.value ? 'ar-mode ar-mode-selected' : 'ar-mode'
            }
          >
            <div className="ar-mode-head">
              <input
                type="radio"
                name="ruleMode"
                checked={mode === option.value}
                disabled={locked || isExam}
                onChange={() => setMode(option.value)}
              />
              <strong>{option.label}</strong>
              {mode === option.value && (
                <span className="ar-chip">
                  <CircleCheck size={13} /> {isExam ? 'Only option' : 'Selected'}
                </span>
              )}
            </div>
            <p>{option.text}</p>
          </label>
        ))}
      </div>

      <h2 className="ar-heading">Applications</h2>
      <label htmlFor="arApp" className="ar-label">
        Application (executable file name)
      </label>
      <div className="ar-add-row">
        <div className="ar-add-field">
          <input
            id="arApp"
            className={appError ? 'ar-input ar-input-error' : 'ar-input'}
            placeholder="e.g. game.exe"
            value={appInput}
            disabled={locked}
            onChange={(e) => setAppInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addApp()
              }
            }}
          />
          {appError ? (
            <p className="ar-error">{appError}</p>
          ) : (
            <p className="ar-hint">Include the extension. Letter case is ignored.</p>
          )}
        </div>
        <button
          type="button"
          className="ar-btn ar-btn-big"
          disabled={locked}
          onClick={addApp}
        >
          Add application
        </button>
      </div>
      <RuleTable
        head="Application"
        items={apps}
        ruleText={ruleText}
        locked={locked}
        emptyText="No applications yet."
        onRemove={(item) => setApps(apps.filter((a) => a !== item))}
      />

      <h2 className="ar-heading">Websites</h2>
      <label htmlFor="arSite" className="ar-label">
        Website
      </label>
      <div className="ar-add-row">
        <div className="ar-add-field">
          <input
            id="arSite"
            className={siteError ? 'ar-input ar-input-error' : 'ar-input'}
            placeholder="e.g. games.example.com"
            value={siteInput}
            disabled={locked}
            onChange={(e) => setSiteInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addSite()
              }
            }}
          />
          {siteError ? (
            <p className="ar-error">{siteError}</p>
          ) : (
            <p className="ar-hint">Enter the address without http://.</p>
          )}
        </div>
        <button
          type="button"
          className="ar-btn ar-btn-big"
          disabled={locked}
          onClick={addSite}
        >
          Add website
        </button>
      </div>
      <RuleTable
        head="Website"
        items={websites}
        ruleText={ruleText}
        locked={locked}
        emptyText="No websites yet."
        onRemove={(item) => setWebsites(websites.filter((w) => w !== item))}
      />

      {saveError && <p className="ar-error ar-save-error">{saveError}</p>}

      <button type="submit" className="ar-primary" disabled={locked}>
        Save Rules
      </button>
    </form>
  )
}

export default RulesEditor