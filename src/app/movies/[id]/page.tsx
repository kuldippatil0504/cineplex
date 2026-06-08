"use client"

import { use, useEffect } from "react"
import { useRouter } from "next/navigation"
import { mockMovies } from "@/lib/data"
import { useBookingStore } from "@/store/useBookingStore"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft } from "lucide-react"

export default function MovieDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const { id } = use(params)
  const movie = mockMovies.find(m => m.id === id)
  
  const setSelectedMovie = useBookingStore(state => state.setSelectedMovie)
  const clearBooking = useBookingStore(state => state.clearBooking)

  useEffect(() => {
    // Start fresh when viewing a movie
    clearBooking()
  }, [clearBooking])

  if (!movie) {
    return <div className="container mx-auto p-12 text-center font-black text-4xl">Movie not found</div>
  }

  const handleBookNow = () => {
    setSelectedMovie(movie)
    router.push('/booking/showtimes')
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <Button 
        variant="outline" 
        onClick={() => router.back()}
        className="mb-8"
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> Back
      </Button>
      
      <div className="grid md:grid-cols-2 gap-12 bg-white dark:bg-zinc-900 border-4 border-foreground p-8 neo-shadow-lg">
        <div className="relative aspect-[2/3] border-4 border-foreground">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={movie.imageUrl}
            alt={movie.title}
            className="object-cover w-full h-full"
          />
        </div>
        
        <div className="flex flex-col justify-center">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-6">
            {movie.title}
          </h1>
          
          <div className="flex gap-4 mb-8">
            <Badge variant="default" className="text-lg py-1 px-4">{movie.rating}</Badge>
            <Badge variant="secondary" className="text-lg py-1 px-4">{movie.genre}</Badge>
          </div>
          
          <div className="text-4xl font-black mb-12">
            ${movie.price.toFixed(2)}
          </div>
          
          <Button 
            size="lg" 
            className="w-full text-2xl py-8 neo-shadow-lg"
            onClick={handleBookNow}
          >
            BOOK TICKETS NOW
          </Button>
        </div>
      </div>
    </div>
  )
}
