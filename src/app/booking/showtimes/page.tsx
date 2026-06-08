"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useBookingStore, Cinema, Showtime } from "@/store/useBookingStore"
import { mockCinemas, mockShowtimes } from "@/lib/data"
import { CinemaCard } from "@/components/CinemaCard"
import { Button } from "@/components/ui/button"

export default function ShowtimesPage() {
  const router = useRouter()
  const { selectedMovie, selectedCinema, selectedShowtime, setSelectedCinema, setSelectedShowtime } = useBookingStore()
  
  const [error, setError] = useState("")

  useEffect(() => {
    if (!selectedMovie) {
      router.push("/")
    }
  }, [selectedMovie, router])

  if (!selectedMovie) return null

  const handleSelectShowtime = (cinema: Cinema, showtime: Showtime) => {
    setSelectedCinema(cinema)
    setSelectedShowtime(showtime)
    setError("")
  }

  const handleNext = () => {
    if (!selectedCinema || !selectedShowtime) {
      setError("Please select a cinema and showtime to continue.")
      return
    }
    router.push("/booking/seats")
  }

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8 text-center bg-white dark:bg-zinc-900 border-4 border-foreground p-4 neo-shadow">
        SELECT CINEMA & SHOWTIME
      </h1>
      
      <div className="flex flex-col gap-8 mb-12">
        {mockCinemas.map(cinema => (
          <CinemaCard
            key={cinema.id}
            cinema={cinema}
            showtimes={mockShowtimes[cinema.id] || []}
            onSelectShowtime={handleSelectShowtime}
            selectedShowtimeId={selectedCinema?.id === cinema.id ? selectedShowtime?.id : undefined}
          />
        ))}
      </div>

      {error && (
        <div className="text-destructive font-bold text-center mb-4 bg-destructive/10 p-4 border-2 border-destructive">
          {error}
        </div>
      )}

      <div className="flex justify-between items-center bg-white dark:bg-zinc-900 border-4 border-foreground p-6 neo-shadow">
        <div className="font-bold">
          {selectedCinema && selectedShowtime ? (
            <p>
              SELECTED: <span className="text-primary">{selectedCinema.name}</span> AT <span className="text-primary">{selectedShowtime.time}</span>
            </p>
          ) : (
            <p>NO SHOWTIME SELECTED</p>
          )}
        </div>
        <Button size="lg" onClick={handleNext} disabled={!selectedCinema || !selectedShowtime}>
          CONTINUE TO SEATS
        </Button>
      </div>
    </div>
  )
}
