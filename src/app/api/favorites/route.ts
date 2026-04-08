import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/src/lib/prisma'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const userId = searchParams.get('userId')!
  const data = await prisma.favorite.findMany({ where: { userId }, include: { listing: true } })
  return NextResponse.json({ ok:true, data })
}

export async function POST(req: NextRequest) {
  const { userId, listingId } = await req.json()
  try {
    await prisma.favorite.create({ data: { userId, listingId } })
    return NextResponse.json({ ok:true, favored: true })
  } catch {
    await prisma.favorite.delete({ where: { userId_listingId: { userId, listingId } } })
    return NextResponse.json({ ok:true, favored: false })
  }
}
