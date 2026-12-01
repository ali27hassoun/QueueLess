import { useState } from 'react'

import {
  Search,
  Ticket,
  CheckCircle,
  Clock,
  XCircle,
  SkipForward,
  Activity
} from 'lucide-react'

import { getEmployeeTickets } from '../../utils/employeeTicketUtils'

import '../../styles/EmployeeTickets.css'

function Tickets() {
  const [tickets] = useState(() => getEmployeeTickets())

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('All')

  // Statistics
  const completedCount = tickets.filter(
    ticket => ticket.status === 'Completed'
  ).length

  const waitingCount = tickets.filter(
    ticket => ticket.status === 'Waiting'
  ).length

  const skippedCount = tickets.filter(
    ticket => ticket.status === 'Skipped'
  ).length

  // Search and status filtering
  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch =
      ticket.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.service.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus =
      selectedStatus === 'All' || ticket.status === selectedStatus

    return matchesSearch && matchesStatus
  })

  // Status icons
  const getStatusIcon = status => {
    switch (status) {
      case 'Completed':
        return <CheckCircle size={15} />

      case 'Waiting':
        return <Clock size={15} />

      case 'Skipped':
        return <SkipForward size={15} />

      case 'Cancelled':
        return <XCircle size={15} />

      case 'In Service':
        return <Activity size={15} />

      default:
        return <Ticket size={15} />
    }
  }

  return (
    <div className="employee-tickets-page">

      {/* Page Heading */}
      <div className="tickets-page-heading">
        <div>
          <span className="employee-label">TICKET MANAGEMENT</span>
          <h1>Ticket History</h1>
          <p>Review and track tickets assigned to your service desk.</p>
        </div>
      </div>

      {/* Statistics */}
      <section className="ticket-statistics">

        <div className="ticket-stat-card">
          <div className="ticket-stat-icon completed-icon">
            <CheckCircle size={22} />
          </div>

          <div>
            <span>Completed Tickets</span>
            <strong>{completedCount}</strong>
          </div>
        </div>

        <div className="ticket-stat-card">
          <div className="ticket-stat-icon waiting-icon">
            <Clock size={22} />
          </div>

          <div>
            <span>Waiting Tickets</span>
            <strong>{waitingCount}</strong>
          </div>
        </div>

        <div className="ticket-stat-card">
          <div className="ticket-stat-icon skipped-icon">
            <SkipForward size={22} />
          </div>

          <div>
            <span>Skipped Tickets</span>
            <strong>{skippedCount}</strong>
          </div>
        </div>

      </section>

      {/* Ticket History */}
      <section className="ticket-history-section">

        <div className="ticket-history-heading">
          <div>
            <h2>All Tickets</h2>
            <p>Tickets associated with Service Desk 03.</p>
          </div>

          <span className="ticket-total">
            {filteredTickets.length} Tickets
          </span>
        </div>

        {/* Search and Filter */}
        <div className="ticket-filters">

          <div className="ticket-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search ticket, student, or service..."
              value={searchTerm}
              onChange={event => setSearchTerm(event.target.value)}
            />
          </div>

          <select
            value={selectedStatus}
            onChange={event => setSelectedStatus(event.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Completed">Completed</option>
            <option value="In Service">In Service</option>
            <option value="Waiting">Waiting</option>
            <option value="Skipped">Skipped</option>
            <option value="Cancelled">Cancelled</option>
          </select>

        </div>

        {/* Tickets Table */}
        <div className="ticket-table-wrapper">

          <table className="employee-ticket-table">

            <thead>
              <tr>
                <th>Ticket Number</th>
                <th>Student</th>
                <th>Service</th>
                <th>Arrival Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {filteredTickets.length > 0 ? (

                filteredTickets.map(ticket => (
                  <tr key={ticket.id}>

                    <td><strong>{ticket.id}</strong></td>

                    <td>{ticket.student}</td>

                    <td>{ticket.service}</td>

                    <td>{ticket.arrival}</td>

                    <td>
                      <span className={`ticket-status ${ticket.status.toLowerCase().replace(' ', '-')}`}>
                        {getStatusIcon(ticket.status)}
                        {ticket.status}
                      </span>
                    </td>

                  </tr>
                ))

              ) : (

                <tr>
                  <td colSpan="5" className="no-tickets">
                    No tickets match your search.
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

export default Tickets