import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export interface User {
  id: string
  name: string
  email: string
  password: string
  role: 'student' | 'teacher'
  class?: string
  grade?: number
  selectedGroup?: number
}

export interface StudentProgress {
  userId: string
  moduleId: string
  lessonSlug: string
  completed: boolean
  score?: number
  completedAt?: Date
}

// Simple in-memory storage for demo (replace with database in production)
const users: User[] = [
  { id: '1', name: 'Lucas Donoso', email: 'lucas.donoso@school.nl', password: 'demo123', role: 'student' },
  { id: '2', name: 'Sofía Donoso', email: 'sofia.donoso@school.nl', password: 'demo123', role: 'student' },
  { id: '3', name: 'Nuria Donoso', email: 'nuria.donoso@school.nl', password: 'demo123', role: 'student' },
  { id: '4', name: 'Annette van Bijnen', email: 'annette.vanbijnen@school.nl', password: 'demo123', role: 'teacher' }
]

const progress: StudentProgress[] = [
  // All progress cleared - fresh start for all students
]

export async function login(email: string, password: string): Promise<User | null> {
  // Simple authentication (replace with proper password hashing in production)
  const user = users.find(u => u.email === email)
  if (user && password === 'demo123') {
    // Set session cookie
    cookies().set('session', JSON.stringify({ userId: user.id }), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7 // 1 week
    })
    return user
  }
  return null
}

export async function logout() {
  cookies().delete('session')
  redirect('/login')
}

export async function getCurrentUser(): Promise<User | null> {
  const session = cookies().get('session')
  if (!session) return null
  
  try {
    const sessionData = JSON.parse(session.value)
    const user = users.find(u => u.id === sessionData.userId)
    if (!user) return null
    
    // If session has selectedGroup, use it; otherwise use user's stored selectedGroup
    return {
      ...user,
      selectedGroup: sessionData.selectedGroup || user.selectedGroup
    }
  } catch {
    return null
  }
}

export async function requireAuth(): Promise<User> {
  const user = await getCurrentUser()
  if (!user) {
    redirect('/login')
  }
  return user
}

export async function requireStudent(): Promise<User> {
  const user = await requireAuth()
  if (user.role !== 'student') {
    redirect('/login')
  }
  return user
}

export async function requireTeacher(): Promise<User> {
  const user = await requireAuth()
  if (user.role !== 'teacher') {
    redirect('/login')
  }
  return user
}

export function getAllUsers(): User[] {
  return users
}

export function getStudentProgress(userId: string): StudentProgress[] {
  return progress.filter(p => p.userId === userId)
}

export function getAllProgress(): StudentProgress[] {
  return progress
}

export function saveProgress(progressData: Omit<StudentProgress, 'completedAt'>) {
  const existingIndex = progress.findIndex(
    p => p.userId === progressData.userId && 
        p.moduleId === progressData.moduleId && 
        p.lessonSlug === progressData.lessonSlug
  )
  
  const newProgress = { ...progressData, completedAt: new Date() }
  
  if (existingIndex >= 0) {
    progress[existingIndex] = newProgress
  } else {
    progress.push(newProgress)
  }
}

export function updateUserGroup(userId: string, selectedGroup: number) {
  const userIndex = users.findIndex(u => u.id === userId)
  if (userIndex >= 0) {
    users[userIndex].selectedGroup = selectedGroup
  }
}
