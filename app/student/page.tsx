import { requireStudent, getStudentProgress } from '@/lib/auth'
import { redirect } from 'next/navigation'

export default async function StudentHome(){
  const student = await requireStudent()
  
  // Redirect to group selection if no group is selected
  if (!student.selectedGroup) {
    redirect('/student/select-group')
  }
  
  const progress = getStudentProgress(student.id)
  
  // Get modules for the selected group
  const getModulesForGroup = (group: number) => {
    const modules = []
    
    if (group === 4) {
      modules.push(
        { id: 'rekenen-g4', title: 'Rekenen G4', color: 'blue' },
        { id: 'taal-g4', title: 'Taal G4', color: 'purple' },
        { id: 'wereldorientatie-g4', title: 'Wereldoriëntatie G4', color: 'orange' },
        { id: 'creatief-g4', title: 'Creatief G4', color: 'pink' }
      )
    } else if (group === 5) {
      modules.push(
        { id: 'nederlands-g5', title: 'Nederlands G5', color: 'green' },
        { id: 'rekenen-g5', title: 'Rekenen G5', color: 'indigo' },
        { id: 'wereldorientatie-g5', title: 'Wereldoriëntatie G5', color: 'teal' },
        { id: 'creatief-g5', title: 'Creatief G5', color: 'rose' }
      )
    } else if (group === 6) {
      modules.push(
        { id: 'nederlands-g6', title: 'Nederlands G6', color: 'emerald' },
        { id: 'rekenen-g6', title: 'Rekenen G6', color: 'cyan' },
        { id: 'wereldorientatie-g6', title: 'Wereldoriëntatie G6', color: 'amber' },
        { id: 'creatief-g6', title: 'Creatief G6', color: 'violet' }
      )
    } else if (group === 7) {
      modules.push(
        { id: 'nederlands-g7', title: 'Nederlands G7', color: 'lime' },
        { id: 'rekenen-g7', title: 'Rekenen G7', color: 'sky' },
        { id: 'wereldorientatie-g7', title: 'Wereldoriëntatie G7', color: 'yellow' },
        { id: 'creatief-g7', title: 'Creatief G7', color: 'fuchsia' }
      )
    } else if (group === 8) {
      modules.push(
        { id: 'nederlands-g8', title: 'Nederlands G8', color: 'red' },
        { id: 'rekenen-g8', title: 'Rekenen G8', color: 'slate' },
        { id: 'wereldorientatie-g8', title: 'Wereldoriëntatie G8', color: 'stone' },
        { id: 'creatief-g8', title: 'Creatief G8', color: 'neutral' }
      )
    }
    
    return modules
  }

  const availableModules = getModulesForGroup(student.selectedGroup!)
  
  const getModuleProgress = (moduleId: string) => {
    return progress.filter(p => p.moduleId === moduleId && p.completed).length / 6 * 100
  }

  return (
    <main className="grid gap-6">
      <header className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold">Welkom terug, {student.name}!</h3>
          <p className="text-sm opacity-70">Groep {student.selectedGroup} • Kies een vak en ga verder waar je bent gebleven.</p>
        </div>
        <div className="flex gap-2">
          <a 
            href="/student/select-group"
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm"
          >
            Groep wijzigen
          </a>
          <form action="/api/auth/logout" method="POST">
            <button className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600">
              Uitloggen
            </button>
          </form>
        </div>
      </header>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {availableModules.map((module) => {
          const moduleProgress = getModuleProgress(module.id)
          return (
            <div key={module.id} className="rounded-xl border p-6">
              <h2 className="text-xl font-semibold mb-3">{module.title}</h2>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span>Voortgang</span>
                  <span>{Math.round(moduleProgress)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all ${
                      module.color === 'blue' ? 'bg-blue-500' :
                      module.color === 'purple' ? 'bg-purple-500' :
                      module.color === 'orange' ? 'bg-orange-500' :
                      module.color === 'pink' ? 'bg-pink-500' :
                      module.color === 'green' ? 'bg-green-500' :
                      module.color === 'indigo' ? 'bg-indigo-500' :
                      module.color === 'teal' ? 'bg-teal-500' :
                      module.color === 'rose' ? 'bg-rose-500' :
                      module.color === 'emerald' ? 'bg-emerald-500' :
                      module.color === 'cyan' ? 'bg-cyan-500' :
                      module.color === 'amber' ? 'bg-amber-500' :
                      module.color === 'violet' ? 'bg-violet-500' :
                      module.color === 'lime' ? 'bg-lime-500' :
                      module.color === 'sky' ? 'bg-sky-500' :
                      module.color === 'yellow' ? 'bg-yellow-500' :
                      module.color === 'fuchsia' ? 'bg-fuchsia-500' :
                      module.color === 'red' ? 'bg-red-500' :
                      module.color === 'slate' ? 'bg-slate-500' :
                      module.color === 'stone' ? 'bg-stone-500' :
                      'bg-neutral-500'
                    }`}
                    style={{width: `${moduleProgress}%`}}
                  ></div>
                </div>
              </div>
              <a 
                href={`/student/module/${module.id}`}
                className={`inline-block px-4 py-2 rounded-lg text-white font-medium transition-colors ${
                  module.color === 'blue' ? 'bg-blue-500 hover:bg-blue-600' :
                  module.color === 'purple' ? 'bg-purple-500 hover:bg-purple-600' :
                  module.color === 'orange' ? 'bg-orange-500 hover:bg-orange-600' :
                  module.color === 'pink' ? 'bg-pink-500 hover:bg-pink-600' :
                  module.color === 'green' ? 'bg-green-500 hover:bg-green-600' :
                  module.color === 'indigo' ? 'bg-indigo-500 hover:bg-indigo-600' :
                  module.color === 'teal' ? 'bg-teal-500 hover:bg-teal-600' :
                  module.color === 'rose' ? 'bg-rose-500 hover:bg-rose-600' :
                  module.color === 'emerald' ? 'bg-emerald-500 hover:bg-emerald-600' :
                  module.color === 'cyan' ? 'bg-cyan-500 hover:bg-cyan-600' :
                  module.color === 'amber' ? 'bg-amber-500 hover:bg-amber-600' :
                  module.color === 'violet' ? 'bg-violet-500 hover:bg-violet-600' :
                  module.color === 'lime' ? 'bg-lime-500 hover:bg-lime-600' :
                  module.color === 'sky' ? 'bg-sky-500 hover:bg-sky-600' :
                  module.color === 'yellow' ? 'bg-yellow-500 hover:bg-yellow-600' :
                  module.color === 'fuchsia' ? 'bg-fuchsia-500 hover:bg-fuchsia-600' :
                  module.color === 'red' ? 'bg-red-500 hover:bg-red-600' :
                  module.color === 'slate' ? 'bg-slate-500 hover:bg-slate-600' :
                  module.color === 'stone' ? 'bg-stone-500 hover:bg-stone-600' :
                  'bg-neutral-500 hover:bg-neutral-600'
                }`}
              >
                Ga naar lessen
              </a>
            </div>
          )
        })}
      </div>
    </main>
  )
}
