import { NextRequest, NextResponse } from 'next/server'

// Mock database - in a real app, this would be MongoDB
let clients = [
  {
    _id: '1',
    clientName: 'John Smith',
    companyName: 'Acme Corp',
    email: 'john@acme.com',
    phone: '+1-555-0123',
    address: '123 Business St, City, State 12345',
    serviceName: 'Web Development',
    additionalServices: ['SEO', 'Maintenance'],
    status: 'active',
    totalPaid: 15000,
    totalPending: 5000,
    createdAt: new Date().toISOString()
  },
  {
    _id: '2',
    clientName: 'Sarah Johnson',
    companyName: 'Tech Solutions',
    email: 'sarah@techsol.com',
    phone: '+1-555-0124',
    address: '456 Tech Ave, City, State 12346',
    serviceName: 'Mobile App Development',
    additionalServices: ['UI/UX Design'],
    status: 'active',
    totalPaid: 25000,
    totalPending: 10000,
    createdAt: new Date().toISOString()
  }
]

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const data = await request.json()
    const clientIndex = clients.findIndex(c => c._id === params.id)
    
    if (clientIndex === -1) {
      return NextResponse.json(
        { error: 'Client not found' },
        { status: 404 }
      )
    }
    
    clients[clientIndex] = { ...clients[clientIndex], ...data }
    
    return NextResponse.json(clients[clientIndex])
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update client' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const clientIndex = clients.findIndex(c => c._id === params.id)
    
    if (clientIndex === -1) {
      return NextResponse.json(
        { error: 'Client not found' },
        { status: 404 }
      )
    }
    
    clients.splice(clientIndex, 1)
    
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete client' },
      { status: 500 }
    )
  }
}
