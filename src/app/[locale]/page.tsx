'use client'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { useState } from 'react'

export default function Home() {
  const t = useTranslations()
  const [q, setQ] = useState('')
  return (
    <main className="p-4 space-y-4">
      <div className="text-center py-12">
        <img src="/design.png" alt="design" className="mx-auto w-40 opacity-80" />
        <h1 className="text-3xl font-bold mt-4">Homely</h1>
        <p className="text-gray-600 mt-2">Sign in to your account to rent an affordable housing</p>
        <div className="mt-6 space-x-2">
          <Link href="./sign-in" className="btn-primary">Register / Sign In</Link>
        </div>
      </div>

      <div className="card">
        <input className="input" placeholder={t('home.searchPlaceholder')} value={q} onChange={e=>setQ(e.target.value)} />
        <div className="mt-3 flex gap-2">
          <Link href="./listings" className="btn bg-gray-900 text-white">{t('nav.listings')}</Link>
          <Link href="./map" className="btn bg-blue-600 text-white">{t('nav.map')}</Link>
        </div>
      </div>
    </main>
  )
}
