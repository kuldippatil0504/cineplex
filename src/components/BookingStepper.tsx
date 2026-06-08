"use client"

import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

const steps = [
  { id: 'showtimes', label: 'Showtime', path: '/booking/showtimes' },
  { id: 'seats', label: 'Seats', path: '/booking/seats' },
  { id: 'food', label: 'Snacks', path: '/booking/food' },
  { id: 'checkout', label: 'Checkout', path: '/booking/checkout' }
]

export function BookingStepper() {
  const pathname = usePathname()
  
  if (!pathname.startsWith('/booking/')) return null
  
  const currentStepIndex = steps.findIndex(step => pathname.includes(step.id))
  
  // Don't show stepper on success page
  if (pathname.includes('/booking/success')) return null

  return (
    <div className="w-full py-8 mb-8 border-b-4 border-foreground bg-white dark:bg-zinc-900 neo-shadow">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-zinc-200 dark:bg-zinc-800 -z-10" />
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-2 bg-primary transition-all duration-500 ease-in-out -z-10"
            style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
          />

          {steps.map((step, index) => {
            const isCompleted = index < currentStepIndex
            const isCurrent = index === currentStepIndex

            return (
              <div key={step.id} className="flex flex-col items-center relative">
                <div 
                  className={cn(
                    "w-12 h-12 rounded-full border-4 flex items-center justify-center font-black transition-all duration-300 bg-white dark:bg-zinc-900",
                    isCompleted ? "border-primary bg-primary text-primary-foreground" :
                    isCurrent ? "border-primary text-primary scale-110 shadow-[4px_4px_0_0_var(--color-primary)]" :
                    "border-zinc-300 dark:border-zinc-700 text-zinc-300 dark:text-zinc-700"
                  )}
                >
                  {isCompleted ? <Check className="w-6 h-6" /> : index + 1}
                </div>
                <span 
                  className={cn(
                    "absolute -bottom-8 font-bold uppercase tracking-tighter text-sm whitespace-nowrap",
                    isCurrent ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {step.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
