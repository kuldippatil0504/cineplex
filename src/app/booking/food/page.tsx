"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useBookingStore } from "@/store/useBookingStore"
import { mockFoodItems } from "@/lib/data"
import { FoodCard } from "@/components/FoodCard"
import { Button } from "@/components/ui/button"

export default function FoodPage() {
  const router = useRouter()
  const { selectedSeats, foodCart, addFoodItem, removeFoodItem, updateFoodQuantity, getFoodTotal } = useBookingStore()

  useEffect(() => {
    if (selectedSeats.length === 0) {
      router.push("/booking/seats")
    }
  }, [selectedSeats, router])

  if (selectedSeats.length === 0) return null

  const handleNext = () => {
    router.push("/booking/checkout")
  }

  const handleBack = () => {
    router.back()
  }

  // Merge mock food items with cart quantities
  const displayItems = mockFoodItems.map(item => {
    const cartItem = foodCart.find(i => i.id === item.id)
    return cartItem || item
  })

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8 text-center bg-white dark:bg-zinc-900 border-4 border-foreground p-4 neo-shadow">
        GRAB SOME SNACKS
      </h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {displayItems.map(item => (
          <FoodCard
            key={item.id}
            item={item}
            onAdd={() => addFoodItem({ ...item, quantity: 1 })}
            onRemove={() => removeFoodItem(item.id)}
            onUpdateQuantity={(q) => updateFoodQuantity(item.id, q)}
          />
        ))}
      </div>

      <div className="flex justify-between items-center bg-white dark:bg-zinc-900 border-4 border-foreground p-6 neo-shadow">
        <Button variant="outline" size="lg" onClick={handleBack}>
          BACK
        </Button>
        <div className="text-right">
          <div className="font-bold text-sm text-muted-foreground mb-1">
            SNACKS TOTAL
          </div>
          <div className="font-black text-2xl">
            ${getFoodTotal().toFixed(2)}
          </div>
        </div>
        <Button size="lg" onClick={handleNext}>
          CONTINUE TO CHECKOUT
        </Button>
      </div>
    </div>
  )
}
