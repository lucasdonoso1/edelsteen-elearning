'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

type Item = { id:string; type:'mc'|'numeric'|'constructed'; stem:string; options?:string[]; answerKey?:any; rationale?:string; placeholder?:string; acceptedAnswers?:string[]; rubric?:string }

// Shuffle function for arrays
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

// Shuffle quiz items and their options
function shuffleQuiz(items: Item[]): Item[] {
  const shuffledItems = shuffleArray(items)
  
  return shuffledItems.map(item => {
    if (item.type === 'mc' && item.options) {
      // Create array of options with their original indices
      const optionsWithIndex = item.options.map((option, index) => ({ option, originalIndex: index }))
      const shuffledOptions = shuffleArray(optionsWithIndex)
      
      // Update answer key to match new positions
      const newAnswerKey = item.answerKey?.map((originalIndex: number) => {
        return shuffledOptions.findIndex(opt => opt.originalIndex === originalIndex)
      })
      
      return {
        ...item,
        options: shuffledOptions.map(opt => opt.option),
        answerKey: newAnswerKey
      }
    }
    return item
  })
}

export default function QuizRunner({ items }:{items:Item[]}){
  const [shuffledItems, setShuffledItems] = useState<Item[]>([])
  const [isClient, setIsClient] = useState(false)
  const [i,setI] = useState(0)
  const [score,setScore] = useState(0)
  const [completed, setCompleted] = useState(false)
  const router = useRouter()

  // Fix hydration error by only shuffling on client side
  useEffect(() => {
    setShuffledItems(shuffleQuiz(items))
    setIsClient(true)
  }, [items])

  // Don't render quiz content until client-side hydration is complete
  if (!isClient || shuffledItems.length === 0) {
    return (
      <div className="space-y-4">
        <div className="text-lg font-medium">Quiz wordt geladen...</div>
      </div>
    )
  }

  const item = shuffledItems[i]

  const saveQuizProgress = async (finalScore: number) => {
    try {
      // Extract module and lesson info from current URL
      const path = window.location.pathname
      const pathParts = path.split('/')
      const quizId = pathParts[pathParts.length - 1]
      
      // Map quiz IDs to module/lesson info
      const quizMapping: Record<string, {moduleId: string, lessonSlug: string}> = {
        'qz-rekenen-g4-splitsen': { moduleId: 'rekenen-g4', lessonSlug: 'splitsen-tot-20' },
        'qz-rekenen-g4-over-tien': { moduleId: 'rekenen-g4', lessonSlug: 'optellen-over-tien' },
        'qz-nl-g5-hoofdgedachte': { moduleId: 'nederlands-g5', lessonSlug: 'begrijpendlezen-hoofdgedachte' }
      }
      
      const mapping = quizMapping[quizId]
      if (mapping) {
        await fetch('/api/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            moduleId: mapping.moduleId,
            lessonSlug: mapping.lessonSlug,
            completed: true,
            score: finalScore
          })
        })
      }
    } catch (error) {
      console.error('Failed to save progress:', error)
    }
  }
  function check(answer:any){
    let correct = false
    
    if (item.type === 'constructed' && item.acceptedAnswers) {
      // For constructed responses, check if answer contains valid splits
      const userAnswer = String(answer[0]).toLowerCase().replace(/\s/g, '')
      const validSplits = item.acceptedAnswers.map(a => a.toLowerCase().replace(/\s/g, ''))
      
      // Count how many valid splits are found in the answer
      const foundSplits = validSplits.filter(split => userAnswer.includes(split))
      correct = foundSplits.length >= 2
    } else {
      // Standard checking for MC and numeric
      correct = JSON.stringify(answer)===JSON.stringify(item.answerKey)
    }
    
    setScore(s=>s+(correct?1:0))
    
    let feedback = correct ? 'Goed! ' : 'Bijna. '
    if (item.rationale) {
      feedback += item.rationale
    } else if (item.type === 'constructed' && item.rubric) {
      feedback += item.rubric
    }
    
    alert(feedback)
    if(i < shuffledItems.length-1) {
      setI(i+1)
    } else {
      // Save progress when quiz is completed
      saveQuizProgress(score + (correct ? 1 : 0))
      setCompleted(true)
    }
  }
  if (completed) {
    return (
      <div className="space-y-6 text-center">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-green-600">Quiz voltooid! 🎉</h2>
          <p className="text-lg">Je hebt {score} van de {shuffledItems.length} vragen goed beantwoord.</p>
          <div className="text-sm opacity-70">
            Score: {Math.round((score / shuffledItems.length) * 100)}%
          </div>
        </div>
        <div className="flex gap-3 justify-center">
          <button 
            onClick={() => router.push('/student')} 
            className="rounded-xl border bg-blue-500 text-white px-6 py-3 hover:bg-blue-600"
          >
            Terug naar hoofdmenu
          </button>
          <button 
            onClick={() => router.back()} 
            className="rounded-xl border bg-gray-500 text-white px-6 py-3 hover:bg-gray-600"
          >
            Terug naar les
          </button>
          <button 
            onClick={() => {
              // Re-shuffle the quiz when restarting
              window.location.reload()
            }} 
            className="rounded-xl border px-6 py-3 hover:bg-neutral-50"
          >
            Quiz opnieuw doen
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="text-lg font-medium">{i+1}/{shuffledItems.length} · {item.stem}</div>
      {item.type==='mc' && (
        <ul className="grid gap-2">
          {item.options!.map((opt,idx)=> (
            <button key={idx} onClick={()=>check([idx])} className="text-left rounded-xl border p-3 hover:bg-neutral-50">{opt}</button>
          ))}
        </ul>
      )}
      {item.type==='numeric' && (
        <Numeric onSubmit={(v)=>check([Number(v)])} />
      )}
      {item.type==='constructed' && (
        <Constructed onSubmit={(v)=>check([v])} placeholder={item.placeholder} />
      )}
      <div className="text-sm opacity-70">Score: {score}</div>
    </div>
  )
}

function Numeric({ onSubmit }:{ onSubmit:(v:string)=>void }){
  const [v,setV] = useState('')
  return (
    <div className="flex gap-2">
      <input className="rounded-xl border px-3 py-2" value={v} onChange={e=>setV(e.target.value)} />
      <button className="rounded-xl border px-3 py-2" onClick={()=>onSubmit(v)}>Controleer</button>
    </div>
  )
}
function Constructed({ onSubmit, placeholder }:{ onSubmit:(v:string)=>void; placeholder?:string }){
  const [v,setV] = useState('')
  return (
    <div className="space-y-2">
      <div className="text-sm text-gray-600">
        Format: Schrijf twee splits gescheiden door komma's (bijvoorbeeld: w + x, y + z)
      </div>
      <div className="flex gap-2">
        <input 
          className="rounded-xl border px-3 py-2 flex-1" 
          value={v} 
          onChange={e=>setV(e.target.value)} 
          placeholder={placeholder || "Schrijf je antwoord"} 
        />
        <button className="rounded-xl border px-3 py-2" onClick={()=>onSubmit(v)}>Indienen</button>
      </div>
    </div>
  )
}
