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

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const data = await request.json()
    const paymentIndex = payments.findIndex(p => p._id === params.id)
    
    if (paymentIndex === -1) {
      return NextResponse.json(
        { error: 'Payment not found' },
        { status: 404 }
      )
    }
    
    // Get client name if clientId changed
    let clientName = payments[paymentIndex].clientName
    if (data.clientId && data.clientId !== payments[paymentIndex].clientId) {
      const clients = [
        { _id: '1', clientName: 'John Smith' },
        { _id: '2', clientName: 'Sarah Johnson' }
      ]
      const client = clients.find(c => c._id === data.clientId)
      clientName = client?.clientName || 'Unknown Client'
    }
    
    payments[paymentIndex] = { 
      ...payments[paymentIndex], 
      ...data,
      clientName
    }
    
    return NextResponse.json(payments[paymentIndex])
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update payment' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const paymentIndex = payments.findIndex(p => p._id === params.id)
    
    if (paymentIndex === -1) {
      return NextResponse.json(
        { error: 'Payment not found' },
        { status: 404 }
      )
    }
    
    payments.splice(paymentIndex, 1)
    
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete payment' },
      { status: 500 }
    )
  }
}
