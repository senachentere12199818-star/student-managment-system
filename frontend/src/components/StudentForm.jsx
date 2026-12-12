import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import axios from 'axios'

export default function StudentForm({
  student,
  onClose,
  onSave,
  saving
}) {
  const [departments, setDepartments] = useState([])
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    department: ''
  })

  useEffect(() => {
    console.log('API URL:', 'https://student-managment-system-6jaa.onrender.com/api/departments')
    axios.get('https://student-managment-system-6jaa.onrender.com/api/departments/')
  .then(response => {
    console.log('Departments:', response.data)
    const data = Array.isArray(response.data)
      ? response.data
      : response.data.results || []

    setDepartments(data)
  })
  .catch(error => {
    console.log('Department error:', error)
    setError('Could not load departments.')
  })

      .then(response => {
        const data = Array.isArray(response.data)
          ? response.data
          : response.data.results || []

        setDepartments(data)
      })
      .catch(() => {
        setError('Could not load departments.')
      })
  }, [])

  useEffect(() => {
    if (student) {
      setFormData({
        name: student.name || '',
        email: student.email || '',
        password: '',
        department: student.department || ''
      })
    }
  }, [student])

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData(previous => ({
      ...previous,
      [name]: value
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')

    if (!formData.department) {
      setError('Please select a department.')
      return
    }

    if (!student && formData.password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    onSave({
      ...formData,
      department: Number(formData.department)
    })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={event => event.stopPropagation()}
      >
        <div className="modal-header">
          <h2>{student ? 'Edit Student' : 'Add New Student'}</h2>

          <button type="button" className="icon-button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter student name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email address"
            required
          />

          {!student && (
            <>
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create student password"
                minLength={8}
                required
              />
            </>
          )}

          <label>Department</label>
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          >
            <option value="">Select Department</option>

            {departments.map(department => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>

          {error && <p className="error">{error}</p>}

          <div className="form-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={saving}
            >
              {saving
                ? 'Saving...'
                : student
                  ? 'Update Student'
                  : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}