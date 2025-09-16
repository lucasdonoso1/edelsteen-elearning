'use client'
import { useState, useEffect } from 'react'

export default function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [showInstallPrompt, setShowInstallPrompt] = useState(false)

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setShowInstallPrompt(true)
    }

    window.addEventListener('beforeinstallprompt', handler)

    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return

    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    
    if (outcome === 'accepted') {
      setDeferredPrompt(null)
      setShowInstallPrompt(false)
    }
  }

  const handleDismiss = () => {
    setShowInstallPrompt(false)
    setDeferredPrompt(null)
  }

  if (!showInstallPrompt) return null

  return (
    <div className="fixed bottom-4 left-4 right-4 bg-blue-500 text-white p-4 rounded-lg shadow-lg z-50 md:left-auto md:right-4 md:max-w-sm">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <h3 className="font-semibold text-sm">App installeren</h3>
          <p className="text-xs opacity-90 mt-1">
            Installeer Edelsteen op je apparaat voor een betere ervaring!
          </p>
        </div>
        <button
          onClick={handleDismiss}
          className="text-white/70 hover:text-white text-lg leading-none"
          aria-label="Sluiten"
        >
          ×
        </button>
      </div>
      <div className="flex gap-2 mt-3">
        <button
          onClick={handleInstall}
          className="bg-white text-blue-500 px-3 py-1 rounded text-sm font-medium hover:bg-blue-50"
        >
          Installeren
        </button>
        <button
          onClick={handleDismiss}
          className="text-white/70 hover:text-white px-3 py-1 text-sm"
        >
          Later
        </button>
      </div>
    </div>
  )
}
