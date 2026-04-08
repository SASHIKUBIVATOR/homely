'use client'
import useSWR from 'swr'
import { useState } from 'react'
const fetcher = (u:string)=>fetch(u).then(r=>r.json())

export default function Listings() {
  const [q, setQ] = useState('')
  const [min, setMin] = useState('')
  const [max, setMax] = useState('')
  const { data, mutate } = useSWR(`/api/listings?q=${encodeURIComponent(q)}&min=${min||0}&max=${max||100000}`, fetcher)
  const items = data?.data || []
  async function toggleFav(id:string){
    await fetch('/api/favorites', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ userId: 'me', listingId: id }) })
    mutate()
  }
  return (
    <main className="p-4 pb-20 space-y-3">
      <div className="card grid grid-cols-3 gap-2">
        <input className="input col-span-3" placeholder="Search..." value={q} onChange={e=>setQ(e.target.value)} />
        <input className="input" placeholder="Min $" value={min} onChange={e=>setMin(e.target.value)} />
        <input className="input" placeholder="Max $" value={max} onChange={e=>setMax(e.target.value)} />
        <a className="btn bg-blue-600 text-white text-center" href="../map">Map</a>
      </div>
      {items.map((x:any)=> (
        <div key={x.id} className="card flex gap-3">
          <img src={x.photos[0]} alt="" className="w-28 h-20 rounded-xl object-cover" />
          <div className="flex-1">
            <a className="font-semibold block" href={`./listings/${x.id}`}>{x.title}</a>
            <div className="text-gray-500 text-sm">${x.price} · {x.rooms} Room</div>
          </div>
          <button className="px-3 py-2 rounded-xl border" onClick={()=>toggleFav(x.id)}>☆</button>
        </div>
      ))}
    </main>
  )
}
