import { NextResponse } from 'next/server'

// Mock data for dashboard statistics
export async function GET() {
  try {
    // Simulate database queries with mock data
    const stats = {
      totalIncome: 125000,
      totalExpenses: 45000,
      profit: 80000,
      totalClients: 24,
      totalEmployees: 8,
      pendingPayments: 15000,
      recentActivities: [
        {
          id: '1',
          type: 'income',
          description: 'Payment received from Acme Corp',
          amount: 5000,
          date: new Date().toISOString()
        },
        {
          id: '2',
          type: 'expense',
          description: 'Office supplies purchase',
          amount: 250,
          date: new Date(Date.now() - 86400000).toISOString()
        },
        {
          id: '3',
          type: 'client',
          description: 'New client onboarded: Tech Solutions',
          date: new Date(Date.now() - 172800000).toISOString()
        },
        {
          id: '4',
          type: 'employee',
          description: 'Employee assigned to new project',
          date: new Date(Date.now() - 259200000).toISOString()
        }
      ],
      monthlyData: [
        { month: 'Jan', income: 18000, expenses: 7000, profit: 11000 },
        { month: 'Feb', income: 20000, expenses: 8000, profit: 12000 },
        { month: 'Mar', income: 22000, expenses: 7500, profit: 14500 },
        { month: 'Apr', income: 19000, expenses: 6500, profit: 12500 },
        { month: 'May', income: 23000, expenses: 8500, profit: 14500 },
        { month: 'Jun', income: 25000, expenses: 9000, profit: 16000 }
      ],
      expenseCategories: [
        { name: 'Client Service', value: 15000, color: '#0088FE' },
        { name: 'Maintenance', value: 12000, color: '#00C49F' },
        { name: 'Office Supplies', value: 8000, color: '#FFBB28' },
        { name: 'Marketing', value: 6000, color: '#FF8042' },
        { name: 'Other', value: 4000, color: '#8884D8' }
      ]
    }

    return NextResponse.json(stats)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch dashboard stats' },
      { status: 500 }
    )
  }
}
