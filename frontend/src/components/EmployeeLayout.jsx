import { Outlet } from 'react-router-dom'

import EmployeeSidebar from './EmployeeSidebar'
import Topbar from './Topbar'
import '../styles/App.css'

function EmployeeLayout() {
  return (
    <div className="student-layout">

      <EmployeeSidebar />

      <div className="main-container">

        <Topbar />

        <main className="page-content">
          <Outlet />
        </main>

      </div>

    </div>
  )
}

export default EmployeeLayout