import { prisma } from '../src/lib/prisma'

async function main() {
  console.log('Seeding...')
  const user = await prisma.user.upsert({
    where: { phone: '+79990000000' },
    update: {},
    create: { phone: '+79990000000', name: 'Demo Host', locale: 'ru' }
  })

  const examples = [
    { title: 'Cozy loft in the city centre', address: 'Ulitsa Admirala Fokina, 2, Vladivostok', lat: 43.116, lng: 131.887, price: 60, rooms: 2, petFriendly: true },
    { title: 'Neat apartment in the city centre', address: 'Okeanskiy prospekt, 15, Vladivostok', lat: 43.120, lng: 131.890, price: 35, rooms: 2, petFriendly: false },
    { title: 'Primorye\'s Pearl', address: 'Gogolya St, 51, Vladivostok', lat: 43.118, lng: 131.900, price: 45, rooms: 1, petFriendly: true }
  ]

  for (const e of examples) {
    await prisma.listing.create({
      data: {
        title: e.title,
        address: e.address,
        lat: e.lat, lng: e.lng,
        price: e.price, currency: 'USD',
        rooms: e.rooms,
        petFriendly: e.petFriendly,
        checkIn: '14:00', checkOut: '12:00',
        description: 'Available today · 32 m² · 1-2 PERSON',
        photos: [`https://picsum.photos/seed/${Math.floor(Math.random()*1000)}/1200/800`],
        hostId: user.id
      }
    })
  }
  console.log('Done.')
}

main().finally(()=>prisma.$disconnect())
