"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useBookingStore } from "@/store/useBookingStore"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export default function SuccessPage() {
  const router = useRouter()
  const { selectedMovie, clearBooking } = useBookingStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (!selectedMovie) {
      router.push("/")
    }
  }, [selectedMovie, router])

  if (!mounted || !selectedMovie) return null

  return (
    <div className="max-w-2xl mx-auto text-center py-24 animate-in zoom-in duration-500">
      <div className="w-32 h-32 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-foreground neo-shadow-lg">
        <Check className="w-16 h-16" />
      </div>
      
      <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
        BOOKING CONFIRMED!
      </h1>
      
      <p className="text-2xl font-bold mb-12">
        See you at the movies. Prepare for a brutal experience.
      </p>

      <Button 
        size="lg" 
        className="text-2xl py-8 px-12 neo-shadow-lg"
        onClick={() => {
          clearBooking()
          router.push("/")
        }}
      >
        RETURN TO HOME
      </Button>
    </div>
  )
}
