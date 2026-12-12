import { useEffect, useState } from 'react'
import { getStudents } from '../services/studentService'
import { Users, GraduationCap } from 'lucide-react'

export default function Dashboard() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await getStudents()

        // Make sure students is always an array
        setStudents(Array.isArray(data) ? data : data.results || [])
      } catch (err) {
        console.error('Dashboard error:', err)
        setError('Unable to load student information.')
      } finally {
        setLoading(false)
      }
    }

    fetchStudents()
  }, [])

  if (loading) {
    return <div className="dashboard"><h2>Loading dashboard...</h2></div>
  }

  if (error) {
    return <div className="dashboard"><p>{error}</p></div>
  }

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p>Welcome to the Student Management System.</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <Users size={30} />
          <h3>Total Students</h3>
          <h2>{students.length}</h2>
        </div>

        <div className="dashboard-card">
          <GraduationCap size={30} />
          <h3>Departments</h3>
          <h2>
            {new Set(
              students
                .map(student => student.department)
                .filter(Boolean)
            ).size}
          </h2>
        </div>
      </div>
    </div>
  )
}