import { create } from 'zustand'

export type Movie = {
  id: string
  title: string
  genre: string
  rating: string
  imageUrl: string
  price: number
}

export type Cinema = {
  id: string
  name: string
  location: string
}

export type Showtime = {
  id: string
  time: string
  date: string
}

export type Seat = {
  id: string
  row: string
  number: number
  status: 'available' | 'booked' | 'selected'
}

export type CartItem = {
  id: string
  name: string
  price: number
  quantity: number
  imageUrl: string
}

interface BookingState {
  selectedMovie: Movie | null
  selectedCinema: Cinema | null
  selectedShowtime: Showtime | null
  selectedSeats: Seat[]
  foodCart: CartItem[]
  
  setSelectedMovie: (movie: Movie) => void
  setSelectedCinema: (cinema: Cinema) => void
  setSelectedShowtime: (showtime: Showtime) => void
  toggleSeatSelection: (seat: Seat) => void
  addFoodItem: (item: CartItem) => void
  removeFoodItem: (id: string) => void
  updateFoodQuantity: (id: string, quantity: number) => void
  clearBooking: () => void

  getTicketTotal: () => number
  getFoodTotal: () => number
  getGrandTotal: () => number
}

export const useBookingStore = create<BookingState>((set, get) => ({
  selectedMovie: null,
  selectedCinema: null,
  selectedShowtime: null,
  selectedSeats: [],
  foodCart: [],

  setSelectedMovie: (movie) => set({ selectedMovie: movie }),
  setSelectedCinema: (cinema) => set({ selectedCinema: cinema }),
  setSelectedShowtime: (showtime) => set({ selectedShowtime: showtime }),
  
  toggleSeatSelection: (seat) => set((state) => {
    const isSelected = state.selectedSeats.find(s => s.id === seat.id)
    if (isSelected) {
      return { selectedSeats: state.selectedSeats.filter(s => s.id !== seat.id) }
    } else {
      return { selectedSeats: [...state.selectedSeats, { ...seat, status: 'selected' }] }
    }
  }),

  addFoodItem: (item) => set((state) => {
    const existingItem = state.foodCart.find(i => i.id === item.id)
    if (existingItem) {
      return {
        foodCart: state.foodCart.map(i => 
          i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
        )
      }
    }
    return { foodCart: [...state.foodCart, item] }
  }),

  removeFoodItem: (id) => set((state) => ({
    foodCart: state.foodCart.filter(i => i.id !== id)
  })),

  updateFoodQuantity: (id, quantity) => set((state) => ({
    foodCart: state.foodCart.map(i => i.id === id ? { ...i, quantity } : i)
  })),

  clearBooking: () => set({
    selectedMovie: null,
    selectedCinema: null,
    selectedShowtime: null,
    selectedSeats: [],
    foodCart: []
  }),

  getTicketTotal: () => {
    const state = get()
    if (!state.selectedMovie) return 0
    return state.selectedSeats.length * state.selectedMovie.price
  },

  getFoodTotal: () => {
    const state = get()
    return state.foodCart.reduce((total, item) => total + (item.price * item.quantity), 0)
  },

  getGrandTotal: () => {
    return get().getTicketTotal() + get().getFoodTotal()
  }
}))
