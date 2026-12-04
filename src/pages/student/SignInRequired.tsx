import { useNavigate } from 'react-router-dom'
import { Lock } from 'lucide-react'
import './StudentPages.css'

type Props = {
  title: string
  text: string
}

function SignInRequired({ title, text }: Props) {
  const navigate = useNavigate()

  return (
    <div className="sp-card">
      <Lock size={36} className="sp-icon" />
      <h1>{title}</h1>
      <p>{text}</p>
      <button
        type="button"
        className="sp-primary sp-go"
        onClick={() => navigate('/student')}
      >
        Go to sign in
      </button>
    </div>
  )
}

export default SignInRequired