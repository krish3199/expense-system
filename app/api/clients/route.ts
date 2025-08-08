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

export async function GET() {
  return NextResponse.json(clients)
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    const newClient = {
      _id: Date.now().toString(),
      ...data,
      totalPaid: 0,
      totalPending: 0,
      createdAt: new Date().toISOString()
    }
    
    clients.push(newClient)
    
    return NextResponse.json(newClient, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create client' },
      { status: 500 }
    )
  }
}
