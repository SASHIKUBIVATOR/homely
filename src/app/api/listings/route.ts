import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/src/lib/prisma'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const q = searchParams.get('q') || ''
  const min = Number(searchParams.get('min') || 0)
  const max = Number(searchParams.get('max') || 1000000)
  const data = await prisma.listing.findMany({
    where: {
      price: { gte: min, lte: max },
      OR: q ? [{ title: { contains: q, mode: 'insensitive' } }, { address: { contains: q, mode: 'insensitive' } }] : undefined
    },
    orderBy: { createdAt: 'desc' }
  })
  return NextResponse.json({ ok:true, data })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const photos = body.photos?.length ? body.photos : ['https://picsum.photos/seed/new/1200/800']
  const listing = await prisma.listing.create({
    data: {
      title: body.title,
      address: body.address,
      lat: Number(body.lat), lng: Number(body.lng),
      price: Number(body.price), currency: body.currency || 'USD',
      rooms: Number(body.rooms) || 1,
      petFriendly: !!body.petFriendly,
      checkIn: body.checkIn || '14:00',
      checkOut: body.checkOut || '12:00',
      description: body.description || '',
      photos,
      hostId: body.hostId
    }
  })
  return NextResponse.json({ ok:true, data: listing })
}
