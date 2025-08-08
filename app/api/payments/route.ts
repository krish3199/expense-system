import { NextRequest, NextResponse } from 'next/server'

// Mock database
let payments = [
  {
    _id: '1',
    clientId: '1',
    clientName: 'John Smith',
    serviceCost: 20000,
    paidAmount: 15000,
    pendingAmount: 5000,
    paymentDate: '2024-01-15',
    paymentMethod: 'Bank Transfer',
    status: 'partial',
    notes: 'First installment received',
    createdAt: new Date().toISOString()
  },
  {
    _id: '2',
    clientId: '2',
    clientName: 'Sarah Johnson',
    serviceCost: 35000,
    paidAmount: 35000,
    pendingAmount: 0,
    paymentDate: '2024-01-10',
    paymentMethod: 'Credit Card',
    status: 'completed',
    createdAt: new Date().toISOString()
  }
]

export async function GET() {
  return NextResponse.json(payments)
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    // Get client name
    const clients = [
      { _id: '1', clientName: 'John Smith' },
      { _id: '2', clientName: 'Sarah Johnson' }
    ]
    const client = clients.find(c => c._id === data.clientId)
    
    const newPayment = {
      _id: Date.now().toString(),
      ...data,
      clientName: client?.clientName || 'Unknown Client',
      createdAt: new Date().toISOString()
    }
    
    payments.push(newPayment)
    
    return NextResponse.json(newPayment, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create payment' },
      { status: 500 }
    )
  }
}
