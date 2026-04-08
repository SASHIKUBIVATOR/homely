'use client'
import useSWR from 'swr'
const fetcher = (u:string)=>fetch(u).then(r=>r.json())

export default function Favorites() {
  const userId = 'me' // replace with real user id from session in production
  const { data } = useSWR(`/api/favorites?userId=${userId}`, fetcher)
  const items = data?.data || []
  return (
    <main className="p-4 pb-20 space-y-3">
      <h1 className="text-xl font-semibold">Saved</h1>
      {items.map((f:any)=>(
        <a key={f.listing.id} href={`../listings/${f.listing.id}`} className="card flex gap-3">
          <img src={f.listing.photos[0]} className="w-28 h-20 rounded-xl object-cover"/>
          <div className="flex-1">
            <div className="font-semibold">{f.listing.title}</div>
            <div className="text-gray-500 text-sm">${f.listing.price}</div>
          </div>
        </a>
      ))}
      {!items.length && <div className="text-gray-500">No favorites yet.</div>}
    </main>
  )
}
