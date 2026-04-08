import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/src/lib/prisma'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const userId = searchParams.get('userId')!
  const data = await prisma.message.findMany({ where: { OR: [{ fromId: userId }, { toId: userId }] }, orderBy: { createdAt: 'desc' } })
  return NextResponse.json({ ok:true, data })
}

export async function POST(req: NextRequest) {
  const { fromId, toId, listingId, body } = await req.json()
  const m = await prisma.message.create({ data: { fromId, toId, listingId, body } })
  return NextResponse.json({ ok:true, data: m })
}
