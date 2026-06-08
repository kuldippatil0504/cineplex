"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useBookingStore } from "@/store/useBookingStore"
import { generateMockSeats } from "@/lib/data"
import { SeatSelector } from "@/components/SeatSelector"
import { Button } from "@/components/ui/button"

export default function SeatsPage() {
  const router = useRouter()
  const { selectedMovie, selectedShowtime, selectedSeats, toggleSeatSelection, getTicketTotal } = useBookingStore()
  
  // Use useMemo to generate seats only once per render or keep them in state
  const [seats] = useState(() => generateMockSeats())
  const [error, setError] = useState("")

  useEffect(() => {
    if (!selectedMovie || !selectedShowtime) {
      router.push("/booking/showtimes")
    }
  }, [selectedMovie, selectedShowtime, router])

  if (!selectedMovie || !selectedShowtime) return null

  const handleNext = () => {
    if (selectedSeats.length === 0) {
      setError("Please select at least one seat to continue.")
      return
    }
    router.push("/booking/food")
  }

  const handleBack = () => {
    router.back()
  }

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8 text-center bg-white dark:bg-zinc-900 border-4 border-foreground p-4 neo-shadow">
        SELECT YOUR SEATS
      </h1>
      
      <div className="bg-white dark:bg-zinc-900 border-4 border-foreground p-8 mb-12 neo-shadow overflow-x-auto">
        <SeatSelector seats={seats} onToggleSeat={toggleSeatSelection} />
      </div>

      {error && (
        <div className="text-destructive font-bold text-center mb-4 bg-destructive/10 p-4 border-2 border-destructive">
          {error}
        </div>
      )}

      <div className="flex justify-between items-center bg-white dark:bg-zinc-900 border-4 border-foreground p-6 neo-shadow">
        <Button variant="outline" size="lg" onClick={handleBack}>
          BACK
        </Button>
        <div className="text-right">
          <div className="font-bold text-sm text-muted-foreground mb-1">
            {selectedSeats.length} SEATS SELECTED
          </div>
          <div className="font-black text-2xl">
            TOTAL: ${getTicketTotal().toFixed(2)}
          </div>
        </div>
        <Button size="lg" onClick={handleNext} disabled={selectedSeats.length === 0}>
          CONTINUE TO SNACKS
        </Button>
      </div>
    </div>
  )
}
