import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser, updateUserGroup } from '@/lib/auth'
import { cookies } from 'next/headers'

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== 'student') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { selectedGroup } = await request.json()
    
    if (!selectedGroup || selectedGroup < 4 || selectedGroup > 8) {
      return NextResponse.json({ error: 'Invalid group selection' }, { status: 400 })
    }

    updateUserGroup(user.id, selectedGroup)
    
    // Update the session cookie to include the selected group
    const updatedUser = { ...user, selectedGroup }
    cookies().set('session', JSON.stringify({ userId: user.id, selectedGroup }), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7 // 1 week
    })
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Group selection error:', error)
    return NextResponse.json({ error: 'Failed to update group' }, { status: 500 })
  }
}
