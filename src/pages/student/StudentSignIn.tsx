import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { CircleX, TriangleAlert } from 'lucide-react'
import { useStudent } from '../../context/studentContext'
import './StudentPages.css'

function StudentSignIn() {
  const navigate = useNavigate()
  const { signIn } = useStudent()
  const [studentId, setStudentId] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()

    if (!studentId.trim()) {
      setError('Enter your student ID.')
      return
    }

    const message = signIn(studentId)
    if (message) {
      setError(message)
      return
    }

    setError('')
    navigate('/student/materials')
  }

  return (
    <form className="sp-card" onSubmit={handleSubmit} noValidate>
      <h1>Sign in</h1>

      <div className="sp-warn">
        <TriangleAlert size={16} />
        <div>
          <strong>Monitoring starts when you sign in</strong>
          <p>
            While this session is active and you are signed in, your instructor
            can see your screen preview and the applications you run.
            Monitoring stops when you sign out or the session ends. Use this
            computer according to your instructor’s instructions. Signing in
            records which account is used on this computer. It does not
            confirm who is using it.
          </p>
        </div>
      </div>

      <label htmlFor="studentId">Student ID</label>
      <input
        id="studentId"
        className={error ? 'sp-input sp-input-error' : 'sp-input'}
        placeholder="Enter your student ID"
        value={studentId}
        onChange={(e) => setStudentId(e.target.value)}
      />

      {error && (
        <p className="sp-field-error" role="alert">
          <CircleX size={14} />
          <span>{error}</span>
        </p>
      )}

      <button type="submit" className="sp-primary">
        Sign in
      </button>

      <p className="sp-small">
        You need to sign in to get your materials and to submit your work.
      </p>
      <p className="sp-small">
        Files saved on this computer by another student stay private to that
        student.
      </p>
    </form>
  )
}

export default StudentSignIn