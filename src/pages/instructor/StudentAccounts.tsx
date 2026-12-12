import { useCallback, useState } from 'react'
import type { FormEvent } from 'react'
import { CircleCheck, MonitorOff, Search } from 'lucide-react'
import { useLab } from '../../context/labContext'
import type { Student } from '../../data/students'
import ConfirmDialog from '../../components/ConfirmDialog'
import './Classes.css'
import './StudentAccounts.css'
import Toast from '../../components/Toast'

function StudentAccounts() {
  const { students, addStudent, renameStudent, setStudentActive } = useLab()

  const [newId, setNewId] = useState('')
  const [newName, setNewName] = useState('')
  const [idError, setIdError] = useState('')
  const [nameError, setNameError] = useState('')
  const [created, setCreated] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState('')
  const [editError, setEditError] = useState('')
  const [deactivating, setDeactivating] = useState<Student | null>(null)
  const [toast, setToast] = useState('')
  const [query, setQuery] = useState('')
  const clearToast = useCallback(() => setToast(''), [])

  const q = query.trim().toLowerCase()
  const sorted = [...students]
    .sort((a, b) => a.id.localeCompare(b.id))
    .filter(
      (s) =>
        !q || s.id.toLowerCase().includes(q) || s.name.toLowerCase().includes(q),
    )

  function handleCreate(event: FormEvent) {
    event.preventDefault()
    const id = newId.trim()
    const name = newName.trim()
    let ok = true
    setCreated('')

    if (!id) {
      setIdError('Enter a student ID.')
      ok = false
    } else if (!/^[A-Za-z0-9-]+$/.test(id)) {
      setIdError('Use letters, numbers and hyphens only.')
      ok = false
    } else if (students.some((s) => s.id.toLowerCase() === id.toLowerCase())) {
      setIdError('This student ID already exists.')
      ok = false
    } else {
      setIdError('')
    }

    if (!name) {
      setNameError('Enter the student name.')
      ok = false
    } else {
      setNameError('')
    }

    if (!ok) return

    addStudent(id, name)
    setCreated(`Account ${id} created.`)
    setNewId('')
    setNewName('')
  }

  function handleCancel() {
    setNewId('')
    setNewName('')
    setIdError('')
    setNameError('')
    setCreated('')
  }

  function startEdit(student: Student) {
    setEditingId(student.id)
    setEditName(student.name)
    setEditError('')
  }

  function saveEdit(id: string) {
    const name = editName.trim()
    if (!name) {
      setEditError('Enter the student name.')
      return
    }
    renameStudent(id, name)
    setEditingId(null)
    setToast('Change saved.')
  }

  return (
    <div className="classes">
      <h1>Student Accounts</h1>
      <p className="cls-subtitle">
        Create, edit, deactivate, and reactivate accounts. Students cannot
        register themselves.
      </p>

      <div className="cls-layout">
        <div className="cls-main">
                    <div className="stu-toolbar">
            <div className="stu-search">
              <Search size={15} />
              <input
                aria-label="Search students"
                placeholder="Search students"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <span className="stu-count">
              {sorted.length} {sorted.length === 1 ? 'account' : 'accounts'}
            </span>
          </div>
          <div className="cls-table-wrap">
            <table className="cls-table">
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sorted.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="cls-empty">
                      {query
                        ? 'No accounts match your search.'
                        : 'No student accounts yet. Create one on the right.'}
                    </td>
                  </tr>
                ) : (
                  sorted.map((s) => (
                    <tr key={s.id}>
                      <td>{s.id}</td>
                      <td>
                        {editingId === s.id ? (
                          <div>
                            <input
                              aria-label="Student name"
                              className="cls-input cls-input-small"
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                            />
                            {editError && (
                              <p className="cls-error">{editError}</p>
                            )}
                          </div>
                        ) : (
                          s.name
                        )}
                      </td>
                      <td>
                        {s.active ? (
                          <span className="cls-chip cls-chip-green">
                            <CircleCheck size={13} /> Active
                          </span>
                        ) : (
                          <span className="cls-chip cls-chip-off">
                            <MonitorOff size={13} /> Deactivated
                          </span>
                        )}
                      </td>
                      <td>
                        <div className="cls-actions">
                          {editingId === s.id ? (
                            <>
                              <button
                                type="button"
                                className="cls-btn"
                                onClick={() => saveEdit(s.id)}
                              >
                                Save
                              </button>
                              <button
                                type="button"
                                className="cls-btn"
                                onClick={() => setEditingId(null)}
                              >
                                Cancel
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                className="cls-btn"
                                onClick={() => startEdit(s)}
                              >
                                Edit name
                              </button>
                              {s.active ? (
                                <button
                                  type="button"
                                  className="cls-btn"
                                  onClick={() => setDeactivating(s)}
                                >
                                  Deactivate
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  className="cls-btn"
                                  onClick={() => {
                                    setStudentActive(s.id, true)
                                    setToast('Change saved.')
                                  }}
                                >
                                  Reactivate
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="cls-side">
          <form className="cls-card" onSubmit={handleCreate} noValidate>
            <h3>Create account</h3>

            <label htmlFor="studentId" className="cls-label">
              Student ID
            </label>
            <input
              id="studentId"
              className={idError ? 'cls-input cls-input-error' : 'cls-input'}
              placeholder="e.g. SAMPLE-0015"
              value={newId}
              onChange={(e) => setNewId(e.target.value)}
            />
            {idError && <p className="cls-error">{idError}</p>}

            <label htmlFor="studentName" className="cls-label">
              Student name
            </label>
            <input
              id="studentName"
              className={nameError ? 'cls-input cls-input-error' : 'cls-input'}
              placeholder="e.g. Student O"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
            {nameError && <p className="cls-error">{nameError}</p>}

            <p className="cls-hint stu-note">
              Accounts hold only a student ID and a name. All instructors share
              the same accounts. Deactivated accounts keep their records.
            </p>

            {created && <p className="stu-success">{created}</p>}

            <div className="cls-actions">
              <button type="submit" className="cls-primary">
                Save
              </button>
              <button
                type="button"
                className="cls-btn stu-cancel"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>
          </form>
        </aside>
      </div>

      {deactivating && (
        <ConfirmDialog
          title={`Deactivate ${deactivating.name}?`}
          message="The student can no longer sign in. Enrollments and earlier records are kept, and you can reactivate the account later."
          confirmLabel="Deactivate"
          onConfirm={() => {
            setStudentActive(deactivating.id, false)
            setDeactivating(null)
            setToast('Change saved.')
          }}
          onCancel={() => setDeactivating(null)}
        />
      )}
        {toast && <Toast message={toast} onDone={clearToast} />}
    </div>
  )
}

export default StudentAccounts