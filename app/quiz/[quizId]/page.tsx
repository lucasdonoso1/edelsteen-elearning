import { getQuiz } from '@/lib/content'
import QuizRunner from '@/components/QuizRunner'
export default async function QuizPage({ params }:{ params:{ quizId:string } }){
  const quiz = await getQuiz(params.quizId)
  return (
    <main className="max-w-2xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Quiz</h1>
      <QuizRunner items={quiz.items} />
    </main>
  )
}
