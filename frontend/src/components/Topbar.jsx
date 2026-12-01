import { useLocation } from 'react-router-dom'
import { Bell, UserRound } from 'lucide-react'
import { useState } from 'react'

import '../styles/Topbar.css'

function Topbar() {
  const [showNotifications, setShowNotifications] = useState(false)
  const location = useLocation()

  const pageTitles = {
    // Student pages
    '/dashboard': 'Dashboard',
    '/departments': 'Departments',
    '/my-ticket': 'My Ticket',
    '/history': 'History',

    // Employee pages
    '/employee-dashboard': 'Dashboard',
    '/employee-queues': 'My Queues',
    '/employee-tickets': 'Tickets',

    // Admin pages
    '/admin-dashboard': 'Dashboard'
  }

  const currentTitle = pageTitles[location.pathname] || 'Dashboard'

  const role = sessionStorage.getItem('queuelessRole')
  const userEmail = sessionStorage.getItem('queuelessUser')

  const roleName = role
    ? role.charAt(0).toUpperCase() + role.slice(1)
    : 'User'

  return (
    <header className="topbar">

      {/* Page Title */}
      <div className="topbar-title">
        <h2>{currentTitle}</h2>
        <p>Welcome to your {roleName.toLowerCase()} portal</p>
      </div>

      {/* Right Side */}
      <div className="topbar-actions">

        <div className="notification-wrapper">

          <button
            className="notification-button"
            aria-label="Notifications"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={20} />
            <span className="notification-dot"></span>
          </button>

          {showNotifications && (
            <div className="notification-popup">
              <strong>Notifications</strong>
              <p>You don't have any notifications yet.</p>
            </div>
          )}

        </div>

        <div className="topbar-divider"></div>

        <div className="student-profile">
          <div className="profile-avatar">
            <UserRound size={20} />
          </div>

          <div className="profile-info">
            <span className="profile-name">{roleName}</span>
            <span className="profile-email">{userEmail}</span>
          </div>
        </div>

      </div>

    </header>
  )
}

export default Topbar