import { NextRequest, NextResponse } from 'next/server'

// Mock database
let expenses = [
  {
    _id: '1',
    expenseDate: '2024-01-15',
    expenseDetails: 'Office rent for January',
    category: 'Office Supplies',
    amount: 2000,
    clientId: '1',
    clientName: 'Acme Corp',
    status: 'approved',
    createdAt: new Date().toISOString()
  },
  {
    _id: '2',
    expenseDate: '2024-01-10',
    expenseDetails: 'Software licenses renewal',
    category: 'Software',
    amount: 500,
    status: 'pending',
    createdAt: new Date().toISOString()
  }
]

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const data = await request.json()
    const expenseIndex = expenses.findIndex(e => e._id === params.id)
    
    if (expenseIndex === -1) {
      return NextResponse.json(
        { error: 'Expense not found' },
        { status: 404 }
      )
    }
    
    // Get client name if clientId is provided
    let clientName = data.clientName
    if (data.clientId && data.clientId !== expenses[expenseIndex].clientId) {
      const clients = [
        { _id: '1', clientName: 'John Smith' },
        { _id: '2', clientName: 'Sarah Johnson' }
      ]
      const client = clients.find(c => c._id === data.clientId)
      clientName = client?.clientName
    }
    
    expenses[expenseIndex] = { 
      ...expenses[expenseIndex], 
      ...data,
      clientName
    }
    
    return NextResponse.json(expenses[expenseIndex])
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update expense' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const expenseIndex = expenses.findIndex(e => e._id === params.id)
    
    if (expenseIndex === -1) {
      return NextResponse.json(
        { error: 'Expense not found' },
        { status: 404 }
      )
    }
    
    expenses.splice(expenseIndex, 1)
    
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete expense' },
      { status: 500 }
    )
  }
}
