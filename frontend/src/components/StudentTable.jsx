import { Edit, Trash2, Users } from 'lucide-react'

export default function StudentTable({ students, onEdit, onDelete }) {
  return (
    <div className="student-table-container">
      <table className="student-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>EMAIL</th>
            <th>DEPARTMENT</th>
            <th>REGISTERED</th>
            <th>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="6" className="empty-state">
                <Users size={24} />
                <p>No students found.</p>
              </td>
            </tr>
          ) : (
            students.map((student) => (
              <tr key={student.id}>
                <td>#{student.id}</td>

                <td>
                  {student.name || 'N/A'}
                </td>

                <td>
                  {student.email || 'N/A'}
                </td>

                <td>
                  {student.department_name || 'N/A'}
                </td>

                <td>
                  {student.created_at
                    ? new Date(student.created_at).toLocaleDateString()
                    : 'N/A'}
                </td>

                <td className="action-buttons">
                  <button
                    className="edit-btn"
                    onClick={() => onEdit(student)}
                    title="Edit student"
                  >
                    <Edit size={17} />
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => onDelete(student.id)}
                    title="Delete student"
                  >
                    <Trash2 size={17} />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}