import { useState } from 'react'
import { loginStudent } from '../services/authService'

export default function Login({ onLogin, onRegister }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      const data = await loginStudent(email, password)

      onLogin(data.token)
    } catch {
      setError('Invalid email or password')
    }
  }

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Student Management System</h2>

        <input
          type="text"
          placeholder="Email or Admin Username"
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

        {error && <p className="error">{error}</p>}

        <button type="submit">Login</button>

        <p>
          Don't have an account?{' '}
          <span onClick={onRegister}>Register</span>
        </p>
      </form>
    </div>
  )
}