import { useState, useEffect } from 'react'
import axios from 'axios'
import { registerStudent } from '../services/authService'

export default function Register({
  onRegistered,
  onLogin,
  onRegisteredLogin
}) {
  const [departments, setDepartments] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [department, setDepartment] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    axios.get('https://student-managment-system-6jaa.onrender.com/api/departments')
    
      .then(res => {
        const data = Array.isArray(res.data)
          ? res.data
          : res.data.results || []

        setDepartments(data)
      })
      .catch(err => {
        console.error('Department error:', err)
        setError('Could not load departments.')
      })
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await registerStudent({
        first_name: name,
        email: email,
        password: password,
        department: Number(department)
      })

      const loginData = await onRegistered(email, password)
      onRegisteredLogin(loginData.token)

    } catch (err) {
      console.error('Registration error:', err)
      setError(
        err.response?.data
          ? JSON.stringify(err.response.data)
          : 'Registration failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Student Registration</h2>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <select
          value={department}
          onChange={e => setDepartment(e.target.value)}
          required
        >
          <option value="">Select Department</option>

          {departments.map(dep => (
            <option key={dep.id} value={dep.id}>
              {dep.name}
            </option>
          ))}
        </select>

        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>

        <p>
          Already registered?{' '}
          <span onClick={onLogin}>Login</span>
        </p>
      </form>
    </div>
  )
}