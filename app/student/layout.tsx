import type { ReactNode } from 'react'
export default function StudentLayout({ children }:{children:ReactNode}){
  return (
    <section className="space-y-6">
      <header className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Leerling</h2>
        <nav className="flex gap-2 text-sm">
          <a className="underline" href="/">Home</a>
        </nav>
      </header>
      {children}
    </section>
  )
}
