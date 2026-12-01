import { useState } from 'react'

import {
  getEmployeeTickets,
  updateEmployeeTicketStatus,
  resetEmployeeTickets
} from '../../utils/employeeTicketUtils'

import {
  Users,
  Ticket,
  Clock,
  Play,
  Pause,
  XCircle,
  CheckCircle,
  SkipForward,
  Activity
} from 'lucide-react'

import '../../styles/EmployeeQueue.css'

function MyQueue() {

  const resetDemo = () => {
    const confirmed = window.confirm(
      'Reset the demo queue to its original tickets?'
    )

    if (!confirmed) return

    const restoredTickets = resetEmployeeTickets()

    setTickets(restoredTickets)
    setQueueStatus('Open')
  }
  const [queueStatus, setQueueStatus] = useState('Open')

  const [tickets, setTickets] = useState(() => getEmployeeTickets())

  // Find the current ticket
  const currentTicket = tickets.find(
    ticket => ticket.status === 'In Service'
  ) || null

  // Find all waiting tickets
  const waitingTickets = tickets.filter(
    ticket => ticket.status === 'Waiting'
  )

  // Count completed tickets
  const completedCount = tickets.filter(
    ticket => ticket.status === 'Completed'
  ).length

  // Call the next waiting student
  const callNext = () => {
    if (
      queueStatus !== 'Open' ||
      currentTicket ||
      waitingTickets.length === 0
    ) return

    const nextTicket = waitingTickets[0]

    const updatedTickets = updateEmployeeTicketStatus(
      nextTicket.id,
      'In Service'
    )

    setTickets(updatedTickets)
  }

  // Complete the current ticket
  const completeTicket = () => {
    if (!currentTicket) return

    const updatedTickets = updateEmployeeTicketStatus(
      currentTicket.id,
      'Completed'
    )

    setTickets(updatedTickets)
  }

  // Skip the current ticket
  const skipTicket = () => {
    if (!currentTicket) return

    const updatedTickets = updateEmployeeTicketStatus(
      currentTicket.id,
      'Skipped'
    )

    setTickets(updatedTickets)
  }

  const changeQueueStatus = status => {
    setQueueStatus(status)
  }

  return (
    <div className="employee-queues-page">

      {/* Page Heading */}
      <div className="queues-page-heading">
        <div>
          <span className="employee-label">QUEUE MANAGEMENT</span>
          <h1>My Queue</h1>
          <p>Manage your assigned service desk and waiting students.</p>
          <button
            className="reset-demo-button"
            onClick={resetDemo}
          >
            Reset Demo Queue
          </button>
        </div>
      </div>

      {/* Assigned Queue */}
      <section className="queue-overview-card">
        <div className="queue-overview-info">
          <span>YOUR ASSIGNED DESK</span>
          <h2>Service Desk 03</h2>
          <p>University Services Department</p>
        </div>

        <span className={`queue-status-badge ${queueStatus.toLowerCase()}`}>
          <Activity size={15} /> {queueStatus}
        </span>
      </section>

      {/* Statistics */}
      <section className="queue-management-stats">

        <div className="queue-management-stat">
          <Users size={22} />
          <div>
            <span>Waiting Students</span>
            <strong>{waitingTickets.length}</strong>
          </div>
        </div>

        <div className="queue-management-stat">
          <Ticket size={22} />
          <div>
            <span>Currently Serving</span>
            <strong>{currentTicket ? currentTicket.id : 'None'}</strong>
          </div>
        </div>

        <div className="queue-management-stat">
          <CheckCircle size={22} />
          <div>
            <span>Completed Today</span>
            <strong>{completedCount}</strong>
          </div>
        </div>

      </section>

      {/* Queue Controls */}
      <section className="queue-controls-section">
        <div className="queue-section-heading">
          <h2>Queue Controls</h2>
          <p>Control the operating status of your service desk.</p>
        </div>

        <div className="queue-control-buttons">

          <button
            className={queueStatus === 'Open' ? 'active open-control' : ''}
            onClick={() => changeQueueStatus('Open')}
          >
            <Play size={17} /> Open Queue
          </button>

          <button
            className={queueStatus === 'Paused' ? 'active pause-control' : ''}
            onClick={() => changeQueueStatus('Paused')}
          >
            <Pause size={17} /> Pause Queue
          </button>

          <button
            className={queueStatus === 'Closed' ? 'active close-control' : ''}
            onClick={() => changeQueueStatus('Closed')}
          >
            <XCircle size={17} /> Close Queue
          </button>

        </div>
      </section>

      {/* Currently Serving */}
      <section className="currently-serving-section">

        <div className="queue-section-heading">
          <h2>Currently Serving</h2>
          <p>The student currently being assisted.</p>
        </div>

        {currentTicket ? (

          <div className="current-ticket-card">

            <div className="current-ticket-icon">
              <Ticket size={26} />
            </div>

            <div className="current-ticket-info">
              <span>CURRENT TICKET</span>
              <h2>{currentTicket.id}</h2>
              <p>{currentTicket.student}</p>
            </div>

            <div className="current-ticket-actions">

              <button
                className="complete-ticket-button"
                onClick={completeTicket}
              >
                <CheckCircle size={17} /> Complete
              </button>

              <button
                className="skip-ticket-button"
                onClick={skipTicket}
              >
                <SkipForward size={17} /> Skip
              </button>

            </div>

          </div>

        ) : (

          <div className="no-current-ticket">
            <Ticket size={25} />
            <p>No student is currently being served.</p>
          </div>

        )}

        <button
          className="call-next-button"
          onClick={callNext}
          disabled={
            queueStatus !== 'Open' ||
            currentTicket !== null ||
            waitingTickets.length === 0
          }
        >
          <Play size={18} /> Call Next Student
        </button>

      </section>

      {/* Waiting List */}
      <section className="waiting-list-section">

        <div className="queue-section-heading">

          <div>
            <h2>Waiting List</h2>
            <p>Students waiting at your assigned service desk.</p>
          </div>

          <span className="waiting-list-count">
            {waitingTickets.length} Waiting
          </span>

        </div>

        <div className="waiting-table-wrapper">

          <table className="waiting-table">

            <thead>
              <tr>
                <th>Ticket Number</th>
                <th>Student</th>
                <th>Arrival Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {waitingTickets.length > 0 ? (

                waitingTickets.map(ticket => (
                  <tr key={ticket.id}>
                    <td><strong>{ticket.id}</strong></td>
                    <td>{ticket.student}</td>

                    <td>
                      <span className="arrival-time">
                        <Clock size={14} /> {ticket.arrival}
                      </span>
                    </td>

                    <td>
                      <span className="waiting-status">Waiting</span>
                    </td>
                  </tr>
                ))

              ) : (

                <tr>
                  <td colSpan="4" className="empty-waiting-list">
                    No students are currently waiting.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  )
}

export default MyQueue