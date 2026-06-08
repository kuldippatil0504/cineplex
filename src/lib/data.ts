import { Movie, Cinema, Showtime, Seat, CartItem } from '@/store/useBookingStore'

export const mockMovies: Movie[] = [
  {
    id: 'm1',
    title: 'SPIDER-MAN: BRAND NEW DAY',
    genre: 'SUPERHERO',
    rating: 'PG-13',
    imageUrl: '/images/HF1Vxs1asAAkVZw.jfif',
    price: 14.5
  },
  {
    id: 'm2',
    title: 'THE BATMAN',
    genre: 'ACTION',
    rating: 'PG-13',
    imageUrl: '/images/images (16).jfif',
    price: 14.0
  },
  {
    id: 'm3',
    title: 'JOKER',
    genre: 'DRAMA',
    rating: 'R',
    imageUrl: '/images/images (13).jfif',
    price: 13.0
  },
  {
    id: 'm4',
    title: 'SMILE',
    genre: 'THRILLER',
    rating: 'R',
    imageUrl: '/images/images (18).jfif',
    price: 12.5
  },
  {
    id: 'm5',
    title: 'OBSESSION',
    genre: 'THRILLER',
    rating: 'R',
    imageUrl: '/images/images (14).jfif',
    price: 15.0
  },
  {
    id: 'm6',
    title: 'KABIR SINGH',
    genre: 'ROMANCE',
    rating: 'R',
    imageUrl: '/images/images (15).jfif',
    price: 11.5
  },
  {
    id: 'm7',
    title: 'THE INCREDIBLES',
    genre: 'ANIMATION',
    rating: 'PG',
    imageUrl: '/images/images (20).jfif',
    price: 10.0
  },
  {
    id: 'm8',
    title: 'DHURANDHAR',
    genre: 'ACTION',
    rating: 'R',
    imageUrl: '/images/images (17).jfif',
    price: 12.0
  },
  {
    id: 'm9',
    title: 'BATMAN: VIGILANTE',
    genre: 'ACTION',
    rating: 'PG-13',
    imageUrl: '/images/what-do-you-prefer-in-comics-batman-portrayed-in-a-more-v0-cfd0vq1jhcie1-Photoroom.png',
    price: 13.5
  }
]

export const mockComingSoonMovies: Movie[] = [
  {
    id: 'csm1',
    title: 'THUNDERBOLTS*',
    genre: 'SUPERHERO',
    rating: 'PG-13',
    imageUrl: '/images/images (19).jfif',
    price: 0
  },
  {
    id: 'csm2',
    title: 'THE BOYS',
    genre: 'ACTION',
    rating: 'R',
    imageUrl: '/images/WhatsApp Image 2026-05-15 at 20.30.10.jpeg',
    price: 0
  }
]

export const mockCinemas: Cinema[] = [
  { id: 'c1', name: 'CINEPLEX GRAND', location: 'DOWNTOWN' },
  { id: 'c2', name: 'NEO IMAX', location: 'MIDTOWN' },
  { id: 'c3', name: 'THE BRUTALIST THEATER', location: 'EAST SIDE' }
]

export const mockShowtimes: Record<string, Showtime[]> = {
  'c1': [
    { id: 's1', time: '14:00', date: 'TODAY' },
    { id: 's2', time: '17:30', date: 'TODAY' },
    { id: 's3', time: '21:00', date: 'TODAY' },
  ],
  'c2': [
    { id: 's4', time: '13:00', date: 'TODAY' },
    { id: 's5', time: '16:45', date: 'TODAY' },
    { id: 's6', time: '20:15', date: 'TODAY' },
    { id: 's7', time: '23:30', date: 'TODAY' },
  ],
  'c3': [
    { id: 's8', time: '15:30', date: 'TODAY' },
    { id: 's9', time: '19:00', date: 'TODAY' },
    { id: 's10', time: '22:45', date: 'TODAY' },
  ]
}

export const generateMockSeats = (): Seat[] => {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G']
  const seatsPerRow = 12
  const seats: Seat[] = []

  rows.forEach(row => {
    for (let i = 1; i <= seatsPerRow; i++) {
      // Randomly assign some seats as booked (approx 30%)
      const isBooked = Math.random() < 0.3
      seats.push({
        id: `${row}${i}`,
        row,
        number: i,
        status: isBooked ? 'booked' : 'available'
      })
    }
  })

  return seats
}

export const mockFoodItems: CartItem[] = [
  {
    id: 'f1',
    name: 'CLASSIC POPCORN',
    price: 8,
    quantity: 0,
    imageUrl: 'https://images.unsplash.com/photo-1585647347384-2593bc35786b?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    id: 'f2',
    name: 'CARAMEL POPCORN',
    price: 9,
    quantity: 0,
    imageUrl: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    id: 'f3',
    name: 'NEO COLA',
    price: 5,
    quantity: 0,
    imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    id: 'f4',
    name: 'NACHOS SUPREME',
    price: 11,
    quantity: 0,
    imageUrl: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    id: 'f5',
    name: 'COLD COFFEE',
    price: 6,
    quantity: 0,
    imageUrl: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    id: 'f6',
    name: 'HOT DOG CLASSIC',
    price: 7.5,
    quantity: 0,
    imageUrl: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    id: 'f7',
    name: 'CRISPY FRIES',
    price: 6.5,
    quantity: 0,
    imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=400&h=400'
  },
  {
    id: 'f8',
    name: 'CHOCO GLAZED DONUT',
    price: 4.5,
    quantity: 0,
    imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=400&h=400'
  }
]
