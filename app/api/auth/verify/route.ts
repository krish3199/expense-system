import { NextRequest, NextResponse } from 'next/server'

// Demo users for verification
const demoUsers = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@demo.com',
    role: 'admin' as const
  },
  {
    id: '2',
    name: 'Employee User',
    email: 'employee@demo.com',
    role: 'employee' as const
  }
]

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, message: 'No token provided' },
        { status: 401 }
      )
    }

    const token = authHeader.substring(7)
    
    // Simple token validation (extract user ID)
    if (token.startsWith('demo-token-')) {
      const userId = token.split('-')[2]
      const user = demoUsers.find(u => u.id === userId)
      
      if (user) {
        return NextResponse.json({
          success: true,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
          }
        })
      }
    }
    
    return NextResponse.json(
      { success: false, message: 'Invalid token' },
      { status: 401 }
    )
  } catch (error) {
    console.error('Verify API error:', error)
    return NextResponse.json(
      { success: false, message: 'Server error' },
      { status: 500 }
    )
  }
}
