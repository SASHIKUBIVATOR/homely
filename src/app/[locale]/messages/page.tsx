'use client'
import useSWR from 'swr'
import { useState } from 'react'
const fetcher = (u:string)=>fetch(u).then(r=>r.json())

export default function Messages() {
  const me = 'me' // replace with session user id
  const { data, mutate } = useSWR(`/api/messages?userId=${me}`, fetcher, { refreshInterval: 5000 })
  const [text, setText] = useState('')
  async function send() {
    if (!text) return
    await fetch('/api/messages', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ fromId: me, toId: 'host', body: text }) })
    setText(''); mutate()
  }
  const items = data?.data || []
  return (
    <main className="p-4 pb-20 space-y-3">
      <h1 className="text-xl font-semibold">Messages</h1>
      <div className="space-y-2">
        {items.map((m:any)=>(<div key={m.id} className="card">{m.body}</div>))}
      </div>
      <div className="fixed bottom-16 left-0 right-0 max-w-md mx-auto p-3 bg-white border-t flex gap-2">
        <input className="input flex-1" value={text} onChange={e=>setText(e.target.value)} placeholder="Type message..." />
        <button className="btn-primary" onClick={send}>Send</button>
      </div>
    </main>
  )
}
