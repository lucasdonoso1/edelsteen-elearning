export default function Page(){
  return (
    <main className="grid gap-6">
      <h1 className="text-3xl font-bold">Edelsteen E‑learning</h1>
      <p className="max-w-prose">Adaptieve modules voor groep 1–8 met duidelijke kerndoel‑koppeling en formatieve feedback. Kies een leerroute en ga direct aan de slag.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <a className="rounded-2xl border p-4" href="/login">Leerling</a>
        <a className="rounded-2xl border p-4" href="/login">Leerkracht</a>
      </div>
    </main>
  )
}
