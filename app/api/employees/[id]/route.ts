import { NextRequest, NextResponse } from 'next/server'

// Mock database
let employees = [
  {
    _id: '1',
    employeeName: 'Alice Johnson',
    email: 'alice@company.com',
    phone: '+1-555-0101',
    skills: ['React', 'Node.js', 'MongoDB'],
    workExpertise: 'Full Stack Development',
    assignedClients: ['1'],
    assignedClientNames: ['John Smith'],
    status: 'active',
    salary: 75000,
    joinDate: '2023-01-15',
    createdAt: new Date().toISOString()
  },
  {
    _id: '2',
    employeeName: 'Bob Wilson',
    email: 'bob@company.com',
    phone: '+1-555-0102',
    skills: ['UI/UX Design', 'Figma', 'Adobe Creative Suite'],
    workExpertise: 'UI/UX Design',
    assignedClients: ['2'],
    assignedClientNames: ['Sarah Johnson'],
    status: 'active',
    salary: 65000,
    joinDate: '2023-03-01',
    createdAt: new Date().toISOString()
  }
]

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const data = await request.json()
    const employeeIndex = employees.findIndex(e => e._id === params.id)
    
    if (employeeIndex === -1) {
      return NextResponse.json(
        { error: 'Employee not found' },
        { status: 404 }
      )
    }
    
    // Get client names for assigned clients
    const clients = [
      { _id: '1', clientName: 'John Smith' },
      { _id: '2', clientName: 'Sarah Johnson' }
    ]
    
    const assignedClientNames = data.assignedClients.map((clientId: string) => {
      const client = clients.find(c => c._id === clientId)
      return client?.clientName || 'Unknown Client'
    })
    
    employees[employeeIndex] = { 
      ...employees[employeeIndex], 
      ...data,
      assignedClientNames
    }
    
    return NextResponse.json(employees[employeeIndex])
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update employee' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const employeeIndex = employees.findIndex(e => e._id === params.id)
    
    if (employeeIndex === -1) {
      return NextResponse.json(
        { error: 'Employee not found' },
        { status: 404 }
      )
    }
    
    employees.splice(employeeIndex, 1)
    
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete employee' },
      { status: 500 }
    )
  }
}
