'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useTranslations } from 'next-intl'

export default function Settings() {
  const t = useTranslations()
  const router = useRouter()
  const [lang, setLang] = useState('ru')
  return (
    <main className="p-4 space-y-3">
      <div className="card space-y-2">
        <div className="font-semibold">{t('settings.title')}</div>
        <label className="label">{t('settings.language')}</label>
        <select className="input" value={lang} onChange={e=>setLang(e.target.value)}>
          <option value="ru">Русский</option>
          <option value="en">English</option>
          <option value="zh">中文</option>
        </select>
        <button
          onClick={()=>router.push(`/${lang}`)}
          className="btn-primary mt-2">Apply</button>
      </div>
    </main>
  )
}
