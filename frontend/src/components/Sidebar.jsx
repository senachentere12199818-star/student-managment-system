import { LayoutDashboard, Users, GraduationCap } from 'lucide-react'

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <GraduationCap size={30} />
        <span>EduManage</span>
      </div>

      <p className="sidebar-label">MENU</p>

      <button
        className={`nav-link ${activePage === 'dashboard' ? 'active' : ''}`}
        onClick={() => onNavigate('dashboard')}
      >
        <LayoutDashboard size={19} />
        Dashboard
      </button>

      <button
        className={`nav-link ${activePage === 'students' ? 'active' : ''}`}
        onClick={() => onNavigate('students')}
      >
        <Users size={19} />
        Students
      </button>

      <div className="sidebar-footer">
        Student Management System
        <small>Version 1.0</small>
      </div>
    </aside>
  )
}