import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser, saveProgress } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== 'student') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { moduleId, lessonSlug, completed, score } = await request.json()
    
    saveProgress({
      userId: user.id,
      moduleId,
      lessonSlug,
      completed,
      score
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'Er is een fout opgetreden' },
      { status: 500 }
    )
  }
}
