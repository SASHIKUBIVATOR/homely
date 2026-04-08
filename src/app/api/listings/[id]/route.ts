import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/src/lib/prisma'

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  const it = await prisma.listing.findUnique({ where: { id: params.id } })
  if (!it) return NextResponse.json({ ok:false, error:'Not found' }, { status: 404 })
  return NextResponse.json({ ok:true, data: it })
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json()
  const it = await prisma.listing.update({ where: { id: params.id }, data: body })
  return NextResponse.json({ ok:true, data: it })
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string } }) {
  await prisma.favorite.deleteMany({ where: { listingId: params.id } })
  await prisma.listing.delete({ where: { id: params.id } })
  return NextResponse.json({ ok:true })
}
