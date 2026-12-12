import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import './EmptyState.css'

type Props = {
  icon: ReactNode
  title: string
  text: string
}

function EmptyState({ icon, title, text }: Props) {
  const navigate = useNavigate()

  return (
    <div className="es">
      <div className="es-icon">{icon}</div>
      <h2>{title}</h2>
      <p>{text}</p>
      <button
        type="button"
        className="es-button"
        onClick={() => navigate('/instructor/sessions')}
      >
        Go to sessions
      </button>
    </div>
  )
}

export default EmptyState