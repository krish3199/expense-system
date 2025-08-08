import { NextRequest, NextResponse } from 'next/server'

// Demo users for authentication
const demoUsers = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@demo.com',
    password: 'admin123',
    role: 'admin' as const
  },
  {
    id: '2',
    name: 'Employee User',
    email: 'employee@demo.com',
    password: 'emp123',
    role: 'employee' as const
  }
]

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    console.log('Login attempt:', { email, password }) // Debug log

    // Find user
    const user = demoUsers.find(u => u.email === email && u.password === password)
    
    if (!user) {
      console.log('User not found or invalid credentials')
      return NextResponse.json(
        { success: false, message: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Create simple token (in production, use proper JWT)
    const token = `demo-token-${user.id}-${Date.now()}`

    console.log('Login successful for:', user.email)

    return NextResponse.json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })
  } catch (error) {
    console.error('Login API error:', error)
    return NextResponse.json(
      { success: false, message: 'Server error' },
      { status: 500 }
    )
  }
}
