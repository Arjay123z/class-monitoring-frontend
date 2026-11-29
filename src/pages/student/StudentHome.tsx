import { Navigate } from 'react-router-dom'
import { useSession } from '../../context/sessionContext'
import { useStudent } from '../../context/studentContext'
import NoActiveSession from './NoActiveSession'
import StudentSignIn from './StudentSignIn'

function StudentHome() {
  const { session } = useSession()
  const { student } = useStudent()

  if (!session) return <NoActiveSession />
  if (student) return <Navigate to="/student/materials" replace />
  return <StudentSignIn />
}

export default StudentHome