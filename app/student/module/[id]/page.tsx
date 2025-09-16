import { getModuleMeta } from '@/lib/content'
import { requireStudent, getStudentProgress } from '@/lib/auth'

export default async function ModulePage({ params }:{ params:{ id:string } }){
  const mod = await getModuleMeta(params.id)
  const student = await requireStudent()
  const progress = getStudentProgress(student.id)
  
  const isLessonCompleted = (lessonSlug: string) => {
    return progress.some(p => p.moduleId === params.id && p.lessonSlug === lessonSlug && p.completed)
  }

  const getLessonScore = (lessonSlug: string) => {
    const lessonProgress = progress.find(p => p.moduleId === params.id && p.lessonSlug === lessonSlug && p.completed)
    return lessonProgress?.score || 0
  }

  return (
    <main className="space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{mod.title}</h1>
        <div className="text-sm opacity-70">Groep {mod.groep} · {mod.vak}</div>
      </header>
      <ol className="grid gap-3">
        {mod.lessons.map((l:any) => {
          const completed = isLessonCompleted(l.slug)
          const score = getLessonScore(l.slug)
          
          return (
            <li key={l.slug} className={`rounded-xl border p-4 ${completed ? 'bg-green-50 border-green-200' : ''}`}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <div className="font-medium">{l.title}</div>
                    {completed && (
                      <div className="flex items-center gap-1">
                        <span className="text-green-600 text-sm">✓</span>
                        <span className="text-xs text-green-600">Voltooid</span>
                        {score > 0 && (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                            {score}/5
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="text-sm opacity-70">{l.estimatedMinutes} min</div>
                  
                  {completed && (
                    <div className="w-full bg-green-200 rounded-full h-2 mt-2">
                      <div className="bg-green-500 h-2 rounded-full w-full"></div>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <a 
                    className={`px-3 py-1 rounded text-sm ${completed ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
                    href={`/student/module/${params.id}/lesson/${l.slug}`}
                  >
                    {completed ? 'Opnieuw doen' : 'Start les'}
                  </a>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </main>
  )
}
