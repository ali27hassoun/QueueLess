import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  List,
  Ticket,
  LogOut
} from 'lucide-react'

import logo from '../assets/queueless-mark.png'
import '../styles/Sidebar.css'

function EmployeeSidebar() {
  const navigate = useNavigate()

  const handleLogout = () => {
  sessionStorage.removeItem('queuelessUser')
  sessionStorage.removeItem('queuelessRole')

  navigate('/')
}
  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-glow">
          <img
            src={logo}
            alt="QueueLess Logo"
            className="sidebar-logo-image"
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">

        <p className="nav-label">EMPLOYEE MENU</p>

        <NavLink to="/employee-dashboard" className="nav-link">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/employee-queues" className="nav-link">
          <List size={20} />
          <span>My Queue</span>
        </NavLink>

        <NavLink to="/employee-tickets" className="nav-link">
          <Ticket size={20} />
          <span>Tickets</span>
        </NavLink>

      </nav>

      {/* Logout */}
      <div className="sidebar-bottom">
        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>

    </aside>
  )
}

export default EmployeeSidebar

