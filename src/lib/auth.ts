import { cookies } from 'next/headers'
import { prisma } from './prisma'
import { randomBytes } from 'crypto'

export async function createSession(userId: string) {
  const token = randomBytes(32).toString('hex')
  const expires = new Date(Date.now() + 30*24*60*60*1000)
  await prisma.session.create({ data: { sessionToken: token, userId, expires } })
  cookies().set('session', token, { httpOnly: true, secure: true, sameSite: 'lax', expires })
}

export async function getSessionUser() {
  const token = cookies().get('session')?.value
  if (!token) return null
  const session = await prisma.session.findUnique({ where: { sessionToken: token }, include: { user: true } })
  if (!session || session.expires < new Date()) return null
  return session.user
}

export async function signOut() {
  const token = cookies().get('session')?.value
  if (token) await prisma.session.deleteMany({ where: { sessionToken: token } })
  cookies().delete('session')
}
