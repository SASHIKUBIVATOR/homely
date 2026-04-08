import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/src/lib/prisma'
import { verifyOtp } from '@/src/lib/sms'
import { createSession } from '@/src/lib/auth'

export async function POST(req: NextRequest) {
  const { phone, code, name } = await req.json()
  if (!phone || !code) return NextResponse.json({ ok:false, error:'phone & code required' }, { status: 400 })
  const ok = await verifyOtp(phone, code)
  if (!ok) return NextResponse.json({ ok:false, error:'invalid code' }, { status: 401 })
  let user = await prisma.user.findUnique({ where: { phone } })
  if (!user) {
    user = await prisma.user.create({ data: { phone, name, locale: 'ru' } })
  }
  await createSession(user.id)
  return NextResponse.json({ ok:true, user: { id: user.id, phone: user.phone, name: user.name } })
}
