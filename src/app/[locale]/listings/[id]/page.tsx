'use client'
import useSWR from 'swr'
const fetcher=(u:string)=>fetch(u).then(r=>r.json())

export default function ListingPage({ params }: { params: { id: string } }) {
  const { data } = useSWR(`/api/listings/${params.id}`, fetcher)
  const it = data?.data
  if (!it) return <main className="p-4">Loading...</main>
  return (
    <main className="p-4 pb-20 space-y-4">
      <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden">
        <img src={it.photos[0]} className="w-full h-full object-cover" />
      </div>
      <div className="card space-y-2">
        <h1 className="text-2xl font-bold">{it.title}</h1>
        <div className="text-gray-600">{it.address}</div>
        <ul className="text-sm text-gray-700 list-disc pl-5">
          <li>${it.price}</li>
          <li>{it.rooms} ROOM · 32 m²</li>
          <li>Available today</li>
        </ul>
        <a href="../../messages" className="btn-primary w-full text-center">Contact Host</a>
      </div>
    </main>
  )
}
