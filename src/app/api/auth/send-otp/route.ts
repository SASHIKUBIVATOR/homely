import { NextRequest, NextResponse } from 'next/server'
import { sendOtp } from '@/src/lib/sms'

export async function POST(req: NextRequest) {
  const { phone } = await req.json()
  if (!phone) return NextResponse.json({ ok: false, error: 'Phone required' }, { status: 400 })
  const r = await sendOtp(phone)
  return NextResponse.json({ ok: r.ok })
}
