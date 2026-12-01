import {
  Users,
  Ticket,
  CheckCircle,
  Clock,
  Activity,
  Monitor
} from 'lucide-react'

import '../../styles/EmployeeDashboard.css'

function Dashboard() {

  // Temporary demonstration data
  const assignedQueue = {
    name: 'Service Desk 03',
    waiting: 10,
    currentlyServing: 'T-103',
    completed: 18,
    status: 'Open'
  }

  // University-wide queue monitoring
  const universityQueues = [
    { id: 1, name: 'Service Desk 01', waiting: 4, status: 'Open' },
    { id: 2, name: 'Service Desk 02', waiting: 7, status: 'Open' },
    { id: 3, name: 'Service Desk 03', waiting: 10, status: 'Open', mine: true },
    { id: 4, name: 'Service Desk 04', waiting: 2, status: 'Open' },
    { id: 5, name: 'Service Desk 05', waiting: 6, status: 'Open' },
    { id: 6, name: 'Service Desk 06', waiting: 1, status: 'Open' },
    { id: 7, name: 'Service Desk 07', waiting: 0, status: 'Paused' },
    { id: 8, name: 'Service Desk 08', waiting: 8, status: 'Open' },
    { id: 9, name: 'Service Desk 09', waiting: 3, status: 'Open' },
    { id: 10, name: 'Service Desk 10', waiting: 5, status: 'Open' },
    { id: 11, name: 'Service Desk 11', waiting: 0, status: 'Closed' },
    { id: 12, name: 'Service Desk 12', waiting: 2, status: 'Open' }
  ]

  const stats = [
    {
      title: 'Students Waiting',
      value: assignedQueue.waiting,
      icon: <Users size={22} />
    },
    {
      title: 'Currently Serving',
      value: assignedQueue.currentlyServing,
      icon: <Ticket size={22} />
    },
    {
      title: 'Completed Today',
      value: assignedQueue.completed,
      icon: <CheckCircle size={22} />
    },
    {
      title: 'Average Wait',
      value: '15 min',
      icon: <Clock size={22} />
    }
  ]

  const openQueues = universityQueues.filter(
    queue => queue.status === 'Open'
  ).length

  const totalWaiting = universityQueues.reduce(
    (total, queue) => total + queue.waiting,
    0
  )

  return (
    <div className="employee-dashboard">

      {/* Welcome Section */}
      <section className="employee-welcome">
        <div>
          <span className="employee-label">
            EMPLOYEE OVERVIEW
          </span>

          <h1>Welcome back!</h1>

          <p>
            Here's an overview of your queue and university operations.
          </p>
        </div>
      </section>

      {/* Personal Queue Statistics */}
      <section className="employee-stats">

        {stats.map((stat, index) => (
          <div className="employee-stat-card" key={index}>

            <div className="employee-stat-icon">
              {stat.icon}
            </div>

            <div className="employee-stat-info">
              <p>{stat.title}</p>
              <h2>{stat.value}</h2>
              <span>Your assigned queue</span>
            </div>

          </div>
        ))}

      </section>

      {/* Assigned Queue */}
      <section className="assigned-queue-section">

        <div className="employee-section-heading">
          <div>
            <h2>My Assigned Queue</h2>
            <p>Your currently assigned service desk.</p>
          </div>

          <span className="my-queue-badge">
            <Activity size={15} />
            {assignedQueue.status}
          </span>
        </div>

        <div className="assigned-queue-card">

          <div className="assigned-queue-icon">
            <Monitor size={26} />
          </div>

          <div className="assigned-queue-details">
            <h3>{assignedQueue.name}</h3>
            <p>Currently assigned to you</p>
          </div>

          <div className="assigned-queue-number">
            <strong>{assignedQueue.waiting}</strong>
            <span>Students waiting</span>
          </div>

        </div>

      </section>

      {/* University Queue Monitor */}
      <section className="university-monitor-section">

        <div className="employee-section-heading">

          <div>
            <h2>University Queue Monitor</h2>
            <p>
              Monitor the status and waiting lists of all service desks.
            </p>
          </div>

          <span className="monitor-badge">
            <Activity size={15} />
            Live Overview
          </span>

        </div>

        {/* Monitor Statistics */}
        <div className="monitor-summary">

          <div>
            <span>Operating Queues</span>
            <strong>{openQueues} / 12</strong>
          </div>

          <div>
            <span>Total Students Waiting</span>
            <strong>{totalWaiting}</strong>
          </div>

        </div>

        {/* Queue Table */}
        <div className="monitor-table-wrapper">

          <table className="monitor-table">

            <thead>
              <tr>
                <th>Service Desk</th>
                <th>Waiting Students</th>
                <th>Status</th>
                <th>Assignment</th>
              </tr>
            </thead>

            <tbody>

              {universityQueues.map(queue => (

                <tr
                  key={queue.id}
                  className={queue.mine ? 'my-queue-row' : ''}
                >

                  <td>
                    <strong>{queue.name}</strong>
                  </td>

                  <td>
                    <span className="waiting-count">
                      {queue.waiting}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`monitor-status ${queue.status.toLowerCase()}`}
                    >
                      {queue.status}
                    </span>
                  </td>

                  <td>
                    {queue.mine ? (
                      <span className="assignment-label">
                        My Queue
                      </span>
                    ) : (
                      <span className="other-assignment">
                        Other Employee
                      </span>
                    )}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        <p className="monitor-note">
          You can monitor other queues, but only manage your assigned queue.
        </p>

      </section>

    </div>
  )
}

export default Dashboard