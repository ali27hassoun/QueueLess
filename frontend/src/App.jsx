import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Login from './pages/Login'

// Student pages
import Dashboard from './pages/student/Dashboard'
import Departments from './pages/student/Departments'
import MyTicket from './pages/student/MyTicket'
import History from './pages/student/History'

// Layouts
import StudentLayout from './components/StudentLayout'

// User roles
const getRole = () => sessionStorage.getItem('queuelessRole')


import EmployeeLayout from './components/EmployeeLayout'
import EmployeeDashboard from './pages/Employee/Dashboard'
import MyQueue from './pages/Employee/MyQueue'
import Tickets from './pages/Employee/Tickets'
function App() {
  const role = getRole()

  return (
    <BrowserRouter>
      <Routes>

        {/* Login page */}
        <Route path="/" element={<Login />} />

        {/* Student area */}
        <Route
          element={
            role === 'student'
              ? <StudentLayout />
              : <Navigate to="/" replace />
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/my-ticket" element={<MyTicket />} />
          <Route path="/history" element={<History />} />
        </Route>

        {/* Employee area - placeholder for now */}
        {/* Employee area */}
        <Route
          element={
            role === 'employee'
              ? <EmployeeLayout />
              : <Navigate to="/" replace />
          }
        >
          <Route
            path="/employee-dashboard"
            element={<EmployeeDashboard />}
          />

          <Route
            path="/employee-queues"
            element={<MyQueue />}
          />

          <Route
            path="/employee-tickets"
            element={<Tickets />}
          />
        </Route>

        {/* Admin area - placeholder for now */}
        <Route
          path="/admin-dashboard"
          element={
            role === 'admin'
              ? <h1>Admin Dashboard Coming Soon!</h1>
              : <Navigate to="/" replace />
          }
        />

        {/* Unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App