'use client'
import { useState } from 'react'

export default function Offer() {
  const [form, setForm] = useState<any>({ rooms: 1, petFriendly: false, checkIn: '14:00', checkOut: '12:00', currency: 'USD' })
  function set<K extends string>(k: K, v: any){ setForm((p:any)=>({ ...p, [k]: v })) }

  async function submit() {
    const res = await fetch('/api/listings', { method: 'POST', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ ...form, lat: 43.116, lng: 131.887 }) })
    if (res.ok) window.location.href = '../listings'
  }
  return (
    <main className="p-4 pb-20 space-y-4">
      <h1 className="text-xl font-semibold">Upload an offer</h1>
      <div className="card space-y-3">
        <label className="label">Title</label>
        <input className="input" placeholder="Type here..." onChange={e=>set('title', e.target.value)} />

        <label className="label">Number of rooms</label>
        <div className="flex gap-2">{[1,2,3,4,5].map(n=>(
          <button key={n} className={`px-3 py-2 rounded-xl border ${form.rooms===n?'bg-blue-600 text-white':''}`} onClick={()=>set('rooms', n)}>{n}</button>
        ))}
          <input className="input w-24" placeholder="custom" onChange={e=>set('rooms', Number(e.target.value||1))} />
        </div>

        <label className="label">Pricing</label>
        <div className="flex gap-2">
          <span className="px-3 py-2 rounded-xl border">$</span>
          <input className="input" placeholder="Amount" onChange={e=>set('price', Number(e.target.value||0))} />
        </div>

        <label className="label">Pet-friendly?</label>
        <div className="flex gap-2">
          <button className={`px-3 py-2 rounded-xl border ${form.petFriendly?'bg-blue-600 text-white':''}`} onClick={()=>set('petFriendly', true)}>Yes</button>
          <button className={`px-3 py-2 rounded-xl border ${!form.petFriendly?'bg-blue-600 text-white':''}`} onClick={()=>set('petFriendly', false)}>No</button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">Check-in</label>
            <input className="input" defaultValue={form.checkIn} onChange={e=>set('checkIn', e.target.value)} />
          </div>
          <div>
            <label className="label">Check-out</label>
            <input className="input" defaultValue={form.checkOut} onChange={e=>set('checkOut', e.target.value)} />
          </div>
        </div>

        <label className="label">Description</label>
        <textarea className="input h-28" placeholder="Type here..." onChange={e=>set('description', e.target.value)} />

        <button className="btn-primary mt-2" onClick={submit}>Complete</button>
      </div>
    </main>
  )
}
