const STORAGE_KEY = 'queuelessEmployeeTickets'

// Initial demonstration tickets
const initialTickets = [
  { id: 'T-098', student: 'Student A', service: 'Document Request', arrival: '09:10 AM', status: 'Completed' },
  { id: 'T-099', student: 'Student B', service: 'Registration', arrival: '09:18 AM', status: 'Completed' },
  { id: 'T-100', student: 'Student C', service: 'Tuition Payment', arrival: '09:25 AM', status: 'Skipped' },
  { id: 'T-101', student: 'Student D', service: 'Document Request', arrival: '09:32 AM', status: 'Completed' },
  { id: 'T-102', student: 'Student E', service: 'Registration', arrival: '09:45 AM', status: 'Cancelled' },

  { id: 'T-103', student: 'Current Student', service: 'Document Request', arrival: '10:02 AM', status: 'In Service' },

  { id: 'T-104', student: 'Student A', service: 'Document Request', arrival: '10:05 AM', status: 'Waiting' },
  { id: 'T-105', student: 'Student B', service: 'Registration', arrival: '10:08 AM', status: 'Waiting' },
  { id: 'T-106', student: 'Student C', service: 'Tuition Payment', arrival: '10:11 AM', status: 'Waiting' },
  { id: 'T-107', student: 'Student D', service: 'Document Request', arrival: '10:14 AM', status: 'Waiting' },
  { id: 'T-108', student: 'Student E', service: 'Registration', arrival: '10:17 AM', status: 'Waiting' }
]

// Retrieve tickets from localStorage
export const getEmployeeTickets = () => {
  const storedTickets = localStorage.getItem(STORAGE_KEY)

  if (storedTickets) {
    return JSON.parse(storedTickets)
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTickets))

  return initialTickets
}

// Save the updated ticket list
export const saveEmployeeTickets = (tickets) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets))
}

// Update one ticket's status
export const updateEmployeeTicketStatus = (ticketId, newStatus) => {
  const tickets = getEmployeeTickets()

  const updatedTickets = tickets.map(ticket =>
    ticket.id === ticketId
      ? { ...ticket, status: newStatus }
      : ticket
  )

  saveEmployeeTickets(updatedTickets)

  return updatedTickets
}

export const resetEmployeeTickets = () => {
  localStorage.removeItem(STORAGE_KEY)
  return getEmployeeTickets()
}