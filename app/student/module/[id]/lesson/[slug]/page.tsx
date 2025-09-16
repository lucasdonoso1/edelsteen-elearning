import { getLesson } from '@/lib/content'
import { requireStudent, getStudentProgress } from '@/lib/auth'
import LessonContent from '@/components/LessonContent'

export default async function LessonPage({ params }:{ params:{ slug:string, id:string } }){
  const lesson = await getLesson(params.slug)
  const student = await requireStudent()
  const progress = getStudentProgress(student.id)
  
  const isCompleted = progress.some(p => 
    p.moduleId === params.id && 
    p.lessonSlug === params.slug && 
    p.completed
  )
  
  const lessonScore = progress.find(p => 
    p.moduleId === params.id && 
    p.lessonSlug === params.slug && 
    p.completed
  )?.score || 0

  return (
    <main className="max-w-3xl mx-auto p-1 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{lesson.title}</h1>
          {isCompleted && (
            <div className="flex items-center gap-2 mt-1">
              <span className="text-green-600 text-sm">✓ Voltooid</span>
              {lessonScore > 0 && (
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                  Score: {lessonScore}/5
                </span>
              )}
            </div>
          )}
        </div>
        <div className="text-sm opacity-70">Groep {lesson.groep} · {lesson.vak}</div>
      </header>
      
      {isCompleted && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-green-600">🎉</span>
            <span className="font-medium text-green-800">Je hebt deze les al voltooid!</span>
          </div>
          <p className="text-sm text-green-700">
            Je kunt de les opnieuw bekijken en de quiz nogmaals maken voor extra oefening.
          </p>
        </div>
      )}
      
      <article className="prose prose-neutral">
        <LessonContent mdx={lesson.mdx} />
      </article>
      
      <footer className="border-t pt-4 flex items-center gap-3">
        <a 
          className={`rounded-xl border px-4 py-2 ${isCompleted ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
          href={`/quiz/${lesson.quizId}`}
        >
          {isCompleted ? 'Quiz opnieuw doen' : 'Quiz starten'}
        </a>
        <button className="rounded-xl border px-4 py-2 hover:bg-gray-50">
          Reflectie invullen
        </button>
      </footer>
    </main>
  )
}
