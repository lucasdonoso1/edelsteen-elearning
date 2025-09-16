'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SelectGroupPage() {
  const [selectedGroup, setSelectedGroup] = useState<number | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const handleSubmit = async () => {
    if (!selectedGroup) return

    setIsSubmitting(true)
    try {
      const response = await fetch('/api/auth/select-group', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ selectedGroup })
      })

      if (response.ok) {
        // Force a hard refresh to ensure the server-side redirect works properly
        window.location.href = '/student'
      } else {
        alert('Er ging iets mis bij het opslaan van je groep.')
      }
    } catch (error) {
      alert('Er ging iets mis bij het opslaan van je groep.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Welkom!</h1>
          <p className="text-gray-600">Selecteer je groep om te beginnen met leren.</p>
        </div>

        <div className="space-y-3 mb-8">
          {[4, 5, 6, 7, 8].map((group) => (
            <button
              key={group}
              onClick={() => setSelectedGroup(group)}
              className={`w-full p-4 rounded-lg border-2 transition-all ${
                selectedGroup === group
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              }`}
            >
              <div className="font-semibold">Groep {group}</div>
              <div className="text-sm opacity-70">
                {group === 4 && 'Leeftijd 7-8 jaar'}
                {group === 5 && 'Leeftijd 8-9 jaar'}
                {group === 6 && 'Leeftijd 9-10 jaar'}
                {group === 7 && 'Leeftijd 10-11 jaar'}
                {group === 8 && 'Leeftijd 11-12 jaar'}
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          disabled={!selectedGroup || isSubmitting}
          className={`w-full py-3 px-4 rounded-lg font-semibold transition-all ${
            selectedGroup && !isSubmitting
              ? 'bg-blue-500 text-white hover:bg-blue-600'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {isSubmitting ? 'Bezig met opslaan...' : 'Start met leren!'}
        </button>
      </div>
    </main>
  )
}
