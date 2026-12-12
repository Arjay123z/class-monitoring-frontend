import { useEffect } from 'react'
import './Toast.css'

type Props = {
  message: string
  onDone: () => void
}

function Toast({ message, onDone }: Props) {
  useEffect(() => {
    const t = window.setTimeout(onDone, 3000)
    return () => window.clearTimeout(t)
  }, [onDone])

  return (
    <div className="toast" role="status">
      {message}
    </div>
  )
}

export default Toast