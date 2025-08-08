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

export async function GET() {
  return NextResponse.json(expenses)
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    // Get client name if clientId is provided
    let clientName = undefined
    if (data.clientId) {
      // In a real app, you'd query the database
      const clients = [
        { _id: '1', clientName: 'John Smith' },
        { _id: '2', clientName: 'Sarah Johnson' }
      ]
      const client = clients.find(c => c._id === data.clientId)
      clientName = client?.clientName
    }
    
    const newExpense = {
      _id: Date.now().toString(),
      ...data,
      clientName,
      createdAt: new Date().toISOString()
    }
    
    expenses.push(newExpense)
    
    return NextResponse.json(newExpense, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create expense' },
      { status: 500 }
    )
  }
}
