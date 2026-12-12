import { useState, useEffect } from 'react'

import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import StudentTable from './components/StudentTable'
import StudentForm from './components/StudentForm'
import Login from './components/Login'
import Register from './components/Register'

import { loginStudent } from './services/authService'
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent
} from './services/studentService'

import './App.css'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [authPage, setAuthPage] = useState('login')
  const [activePage, setActivePage] = useState('dashboard')

  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const [showForm, setShowForm] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState(null)

  const loadStudents = async () => {
    try {
      setLoading(true)
      setError('')

      const data = await getStudents()
      setStudents(Array.isArray(data) ? data : data.results || [])
    } catch (err) {
      console.error(err)
      setError('Could not load students. Check your permissions.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) loadStudents()
  }, [token])

  const handleLogin = (newToken) => {
    localStorage.setItem('token', newToken)
    setToken(newToken)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setAuthPage('login')
  }

  const handleRegistered = async (email, password) => {
    return await loginStudent(email, password)
  }

  const handleAddStudent = () => {
    setSelectedStudent(null)
    setShowForm(true)
  }

  const handleEditStudent = (student) => {
    setSelectedStudent(student)
    setShowForm(true)
  }

  const handleSaveStudent = async (formData) => {
    try {
      setSaving(true)
      setError('')

      if (selectedStudent) {
        await updateStudent(selectedStudent.id, formData)
      } else {
        await createStudent(formData)
      }

      setShowForm(false)
      setSelectedStudent(null)

      await loadStudents()
    } catch (err) {
      console.error('Save student error:', err)

      const data = err.response?.data

      setError(
        data
          ? JSON.stringify(data)
          : 'Could not save student. Check administrator permissions.'
      )
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) {
      return
    }

    try {
      await deleteStudent(id)
      await loadStudents()
    } catch (err) {
      console.error(err)
      alert('Could not delete student. Administrator access may be required.')
    }
  }

  if (!token) {
    return authPage === 'login' ? (
      <Login
        onLogin={handleLogin}
        onRegister={() => setAuthPage('register')}
      />
    ) : (
      <Register
        onRegistered={handleRegistered}
        onLogin={() => setAuthPage('login')}
        onRegisteredLogin={handleLogin}
      />
    )
  }

  return (
    <div className="app">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="main-content">
        <div className="top-bar">
          <span>Administrator</span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {activePage === 'dashboard' && <Dashboard />}

        {activePage === 'students' && (
          <div>
            <div className="students-header">
              <h1>Students Management</h1>

              <button
                className="add-student-btn"
                onClick={handleAddStudent}
              >
                + Add Student
              </button>
            </div>

            {loading && <p>Loading students...</p>}
            {error && <p className="error">{error}</p>}

            {!loading && (
              <StudentTable
                students={students}
                onEdit={handleEditStudent}
                onDelete={handleDelete}
              />
            )}
          </div>
        )}

        {showForm && (
          <StudentForm
            student={selectedStudent}
            onClose={() => setShowForm(false)}
            onSave={handleSaveStudent}
            saving={saving}
          />
        )}
      </main>
    </div>
  )
}

export default App