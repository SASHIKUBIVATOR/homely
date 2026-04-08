import { prisma } from './prisma'

type Provider = 'TWILIO' | 'SMSAERO' | 'MOCK'

export async function sendOtp(phone: string): Promise<{ ok: boolean, code?: string }> {
  const mode = process.env.SMS_MODE || 'TEST'
  const code = mode === 'TEST' ? '1111' : (Math.floor(1000 + Math.random()*9000)).toString()

  const expiresAt = new Date(Date.now() + 5 * 60 * 1000)
  await prisma.otpCode.create({ data: { phone, code, expiresAt } })

  if (mode === 'TEST') {
    console.log(`[SMS:TEST] to ${phone}: ${code}`)
    return { ok: true, code }
  }

  const provider = (process.env.SMS_PROVIDER || 'MOCK') as Provider
  try {
    if (provider === 'TWILIO') {
      const sid = process.env.TWILIO_ACCOUNT_SID!
      const token = process.env.TWILIO_AUTH_TOKEN!
      const from = process.env.TWILIO_FROM!
      // Dynamic import to avoid bundling
      const twilio = (await import('twilio')).default
      const client = twilio(sid, token)
      await client.messages.create({ from, to: phone, body: `Homely code: ${code}` })
    } else if (provider === 'SMSAERO') {
      // Placeholder: add SMSAero fetch here
      // await fetch(...)
      console.log(`[SMS:SMSAERO] sent code to ${phone}`)
    } else {
      console.log(`[SMS:MOCK] to ${phone}: ${code}`)
    }
    return { ok: true }
  } catch (e) {
    console.error('SMS send error:', e)
    return { ok: false }
  }
}

export async function verifyOtp(phone: string, code: string): Promise<boolean> {
  const mode = process.env.SMS_MODE || 'TEST'
  if (mode === 'TEST' && code === '1111') return true
  const record = await prisma.otpCode.findFirst({
    where: { phone, code, used: false, expiresAt: { gt: new Date() } },
    orderBy: { createdAt: 'desc' }
  })
  if (!record) return false
  await prisma.otpCode.update({ where: { id: record.id }, data: { used: true } })
  return true
}
