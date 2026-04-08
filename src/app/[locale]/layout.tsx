import '@/styles/globals.css'
import { notFound } from 'next/navigation'
import { locales } from '../i18n'
import { NextIntlClientProvider } from 'next-intl'
import { ReactNode } from 'react'
import { getMessages, unstable_setRequestLocale } from 'next-intl/server'
import dynamic from 'next/dynamic'
const BottomNav = dynamic(()=>import('@/components/BottomNav'), { ssr: false })

export default async function RootLayout({ params, children }: { params: { locale: string }, children: ReactNode }) {
  const locale = params.locale
  if (!locales.includes(locale as any)) notFound()
  unstable_setRequestLocale(locale)
  const messages = await getMessages({ locale })
  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages} locale={locale}>
          <div className="max-w-md mx-auto pb-16">{children}</div>
          <BottomNav />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
