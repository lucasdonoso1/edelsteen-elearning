import { requireTeacher, getAllUsers, getAllProgress } from '@/lib/auth'

export default async function Dashboard(){
  const teacher = await requireTeacher()
  const users = getAllUsers()
  const progress = getAllProgress()
  
  const students = users.filter(u => u.role === 'student')
  
  // Group students by class
  const studentsByClass = students.reduce((acc, student) => {
    const className = student.class || 'Onbekend'
    if (!acc[className]) acc[className] = []
    acc[className].push(student)
    return acc
  }, {} as Record<string, typeof students>)

  // Calculate progress for each student
  const getStudentProgress = (studentId: string) => {
    const studentProgress = progress.filter(p => p.userId === studentId)
    const completed = studentProgress.filter(p => p.completed).length
    const avgScore = studentProgress.length > 0 
      ? studentProgress.reduce((sum, p) => sum + (p.score || 0), 0) / studentProgress.length 
      : 0
    return { completed, avgScore: Math.round(avgScore * 10) / 10 }
  }

  return (
    <main className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Leerkracht Dashboard</h1>
          <p className="text-gray-600">Welkom terug, {teacher.name}</p>
        </div>
        <form action="/api/auth/logout" method="POST">
          <button className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600">
            Uitloggen
          </button>
        </form>
      </header>

      {Object.entries(studentsByClass).map(([className, classStudents]) => (
        <div key={className} className="bg-white rounded-lg border p-6">
          <h2 className="text-xl font-semibold mb-4">Klas {className}</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-3">Leerling</th>
                  <th className="text-center py-2 px-3">Groep</th>
                  <th className="text-center py-2 px-3">Lessen voltooid</th>
                  <th className="text-center py-2 px-3">Gemiddelde score</th>
                  <th className="text-center py-2 px-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {classStudents.map(student => {
                  const { completed, avgScore } = getStudentProgress(student.id)
                  const statusColor = completed >= 3 ? 'text-green-600' : completed >= 1 ? 'text-yellow-600' : 'text-red-600'
                  const statusText = completed >= 3 ? 'Actief' : completed >= 1 ? 'Begonnen' : 'Niet gestart'
                  
                  return (
                    <tr key={student.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-3 font-medium">{student.name}</td>
                      <td className="py-3 px-3 text-center">{student.grade}</td>
                      <td className="py-3 px-3 text-center">{completed}</td>
                      <td className="py-3 px-3 text-center">
                        {avgScore > 0 ? `${avgScore}/5` : '-'}
                      </td>
                      <td className={`py-3 px-3 text-center font-medium ${statusColor}`}>
                        {statusText}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      <div className="bg-white rounded-lg border p-6">
        <h2 className="text-xl font-semibold mb-4">Overzicht per vak</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium mb-2">Rekenen Groep 4</h3>
            <div className="space-y-2">
              {['splitsen-tot-20', 'structureren-tientallen', 'automatiseren-tafels-2-5-10'].map(lesson => {
                const lessonProgress = progress.filter(p => p.lessonSlug === lesson && p.completed)
                return (
                  <div key={lesson} className="flex justify-between text-sm">
                    <span className="capitalize">{lesson.replace(/-/g, ' ')}</span>
                    <span>{lessonProgress.length} leerlingen</span>
                  </div>
                )
              })}
            </div>
          </div>
          
          <div>
            <h3 className="font-medium mb-2">Nederlands Groep 5</h3>
            <div className="space-y-2">
              {['woordenschat-synoniemen', 'werkwoorden-tegenwoordige-tijd', 'begrijpendlezen-hoofdgedachte'].map(lesson => {
                const lessonProgress = progress.filter(p => p.lessonSlug === lesson && p.completed)
                return (
                  <div key={lesson} className="flex justify-between text-sm">
                    <span className="capitalize">{lesson.replace(/-/g, ' ')}</span>
                    <span>{lessonProgress.length} leerlingen</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
