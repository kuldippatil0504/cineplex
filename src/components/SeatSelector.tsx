import { Seat } from "@/store/useBookingStore"
import { cn } from "@/lib/utils"

interface SeatSelectorProps {
  seats: Seat[]
  onToggleSeat: (seat: Seat) => void
}

export function SeatSelector({ seats, onToggleSeat }: SeatSelectorProps) {
  // Group seats by row
  const seatsByRow = seats.reduce((acc, seat) => {
    if (!acc[seat.row]) {
      acc[seat.row] = []
    }
    acc[seat.row].push(seat)
    return acc
  }, {} as Record<string, Seat[]>)

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-2xl bg-zinc-300 dark:bg-zinc-700 h-8 mb-16 rounded-t-[100%] shadow-[0_10px_20px_rgba(0,0,0,0.3)] flex items-center justify-center">
        <span className="uppercase font-black text-sm text-zinc-500 dark:text-zinc-400">Screen</span>
      </div>
      
      <div className="flex flex-col gap-4">
        {Object.entries(seatsByRow).map(([row, rowSeats]) => (
          <div key={row} className="flex items-center gap-4">
            <span className="font-bold w-4 text-center">{row}</span>
            <div className="flex gap-2">
              {rowSeats.map(seat => (
                <button
                  key={seat.id}
                  disabled={seat.status === 'booked'}
                  onClick={() => onToggleSeat(seat)}
                  className={cn(
                    "w-8 h-8 rounded-t-lg transition-all neo-border flex items-center justify-center text-xs font-bold",
                    seat.status === 'available' && "bg-white hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700",
                    seat.status === 'selected' && "bg-primary text-primary-foreground neo-shadow-sm -translate-y-1",
                    seat.status === 'booked' && "bg-zinc-300 dark:bg-zinc-800 text-transparent opacity-50 cursor-not-allowed border-dashed"
                  )}
                >
                  {seat.number}
                </button>
              ))}
            </div>
            <span className="font-bold w-4 text-center">{row}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-8 mt-12 border-2 border-foreground p-4 bg-white dark:bg-zinc-900 neo-shadow">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 neo-border bg-white dark:bg-zinc-800 rounded-t-lg"></div>
          <span className="font-bold text-sm uppercase">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 neo-border bg-primary rounded-t-lg"></div>
          <span className="font-bold text-sm uppercase">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 neo-border bg-zinc-300 dark:bg-zinc-800 opacity-50 border-dashed rounded-t-lg"></div>
          <span className="font-bold text-sm uppercase">Booked</span>
        </div>
      </div>
    </div>
  )
}
