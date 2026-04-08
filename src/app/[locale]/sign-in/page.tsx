'use client'
import { useState } from 'react'
import { useTranslations } from 'next-intl'

export default function SignIn() {
  const t = useTranslations()
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function send() {
    setLoading(true); setError('')
    const r = await fetch('/api/auth/send-otp', { method:'POST', body: JSON.stringify({ phone }) })
    const j = await r.json()
    setLoading(false)
    if (!j.ok) setError('Failed to send code'); else setSent(true)
  }
  async function login() {
    setLoading(true); setError('')
    const r = await fetch('/api/auth/sign-in', { method:'POST', body: JSON.stringify({ phone, code }) })
    const j = await r.json(); setLoading(false)
    if (!j.ok) setError(j.error || 'Error'); else window.location.href = '../account'
  }

  return (
    <main className="p-4 space-y-3">
      <div className="card space-y-3">
        <label className="label">{t('auth.phone')}</label>
        <input className="input" placeholder="+7 900 000-00-00" value={phone} onChange={e=>setPhone(e.target.value)} />
        {!sent ? (
          <button onClick={send} className="btn-primary disabled:opacity-50" disabled={loading || !phone}>{t('auth.sendCode')}</button>
        ) : (
          <>
            <label className="label">{t('auth.code')}</label>
            <input className="input" placeholder="----" value={code} onChange={e=>setCode(e.target.value)} />
            <button onClick={login} className="btn-primary disabled:opacity-50" disabled={loading || !code}>{t('auth.continue')}</button>
          </>
        )}
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <p className="text-xs text-gray-500 mt-2">SMS_MODE={process.env.NEXT_PUBLIC_SMS_MODE || process.env.SMS_MODE}</p>
      </div>
    </main>
  )
}
