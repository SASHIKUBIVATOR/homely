'use client'
import Link from 'next/link'
import { useParams } from 'next/navigation'

export default function BottomNav() {
  const { locale } = useParams() as { locale: string }
  const base = `/${locale}`
  const items = [
    { href: `${base}/listings`, label: 'Housing List' },
    { href: `${base}/offer`, label: 'My Application' },
    { href: `${base}/favorites`, label: 'Saved' },
    { href: `${base}/account`, label: 'Account Settings' },
  ]
  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t bg-white">
      <div className="max-w-md mx-auto grid grid-cols-4 gap-1 text-xs">
        {items.map(i=> (
          <Link key={i.href} href={i.href} className="py-3 text-center hover:bg-gray-50">{i.label}</Link>
        ))}
      </div>
    </nav>
  )
}
