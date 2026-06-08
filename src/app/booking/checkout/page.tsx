"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useBookingStore } from "@/store/useBookingStore"
import { Button } from "@/components/ui/button"

export default function CheckoutPage() {
  const router = useRouter()
  const { 
    selectedMovie, 
    selectedCinema, 
    selectedShowtime, 
    selectedSeats, 
    foodCart, 
    getTicketTotal, 
    getGrandTotal 
  } = useBookingStore()
  
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    if (selectedSeats.length === 0) {
      router.push("/booking/seats")
    }
  }, [selectedSeats, router])

  if (selectedSeats.length === 0 || !selectedMovie || !selectedCinema || !selectedShowtime) return null

  const handleConfirm = () => {
    setIsProcessing(true)
    // Simulate API call
    setTimeout(() => {
      router.push("/booking/success")
    }, 1500)
  }

  const handleBack = () => {
    router.back()
  }

  return (
    <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8 text-center bg-white dark:bg-zinc-900 border-4 border-foreground p-4 neo-shadow">
        ORDER SUMMARY
      </h1>
      
      <div className="bg-white dark:bg-zinc-900 border-4 border-foreground p-8 mb-8 neo-shadow-lg flex flex-col gap-8">
        
        {/* Movie Info */}
        <div className="flex gap-6 pb-8 border-b-4 border-foreground border-dashed">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={selectedMovie.imageUrl} 
            alt={selectedMovie.title} 
            className="w-24 h-36 object-cover border-2 border-foreground"
          />
          <div>
            <h2 className="text-3xl font-black uppercase tracking-tighter mb-2">{selectedMovie.title}</h2>
            <p className="font-bold text-xl">{selectedCinema.name}</p>
            <p className="font-bold text-muted-foreground">{selectedCinema.location}</p>
            <p className="font-bold text-primary mt-2">
              {selectedShowtime.date} @ {selectedShowtime.time}
            </p>
          </div>
        </div>

        {/* Tickets */}
        <div className="pb-8 border-b-4 border-foreground border-dashed">
          <h3 className="text-xl font-black uppercase mb-4">Tickets</h3>
          <div className="flex justify-between items-center mb-2">
            <span className="font-bold text-lg">
              {selectedSeats.length}x Adult Ticket
            </span>
            <span className="font-bold text-lg">${getTicketTotal().toFixed(2)}</span>
          </div>
          <div className="text-sm font-bold text-muted-foreground">
            Seats: {selectedSeats.map(s => `${s.row}${s.number}`).join(', ')}
          </div>
        </div>

        {/* Food & Beverage */}
        {foodCart.length > 0 && (
          <div className="pb-8 border-b-4 border-foreground border-dashed">
            <h3 className="text-xl font-black uppercase mb-4">Food & Beverage</h3>
            {foodCart.map(item => (
              <div key={item.id} className="flex justify-between items-center mb-2">
                <span className="font-bold text-lg">
                  {item.quantity}x {item.name}
                </span>
                <span className="font-bold text-lg">${(item.quantity * item.price).toFixed(2)}</span>
              </div>
            ))}
          </div>
        )}

        {/* Total */}
        <div className="pt-4 flex justify-between items-end">
          <span className="text-2xl font-black uppercase">Grand Total</span>
          <span className="text-5xl font-black text-primary">${getGrandTotal().toFixed(2)}</span>
        </div>
      </div>

      <div className="flex justify-between items-center gap-4">
        <Button variant="outline" size="lg" onClick={handleBack} disabled={isProcessing}>
          BACK
        </Button>
        <Button 
          size="lg" 
          className="flex-1 text-2xl py-8 neo-shadow-lg" 
          onClick={handleConfirm}
          disabled={isProcessing}
        >
          {isProcessing ? "PROCESSING..." : "CONFIRM & PAY"}
        </Button>
      </div>
    </div>
  )
}
