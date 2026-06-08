import { Cinema, Showtime } from "@/store/useBookingStore"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface CinemaCardProps {
  cinema: Cinema
  showtimes: Showtime[]
  onSelectShowtime: (cinema: Cinema, showtime: Showtime) => void
  selectedShowtimeId?: string
}

export function CinemaCard({ cinema, showtimes, onSelectShowtime, selectedShowtimeId }: CinemaCardProps) {
  return (
    <Card className="neo-border bg-white dark:bg-zinc-900">
      <CardHeader>
        <CardTitle>{cinema.name}</CardTitle>
        <CardDescription>{cinema.location}</CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <h4 className="font-bold mb-4 uppercase">Select Showtime</h4>
        <div className="flex flex-wrap gap-4">
          {showtimes.map(showtime => (
            <Button
              key={showtime.id}
              variant={selectedShowtimeId === showtime.id ? "default" : "outline"}
              onClick={() => onSelectShowtime(cinema, showtime)}
              className="w-24 text-lg"
            >
              {showtime.time}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
