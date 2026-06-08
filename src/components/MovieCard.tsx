import { Movie } from "@/store/useBookingStore"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const getGenreColor = (genre: string) => {
  const g = genre.toUpperCase()
  if (g.includes('THRILLER')) return 'bg-neo-purple text-black'
  if (g.includes('SCI-FI')) return 'bg-neo-cyan text-black'
  if (g.includes('ACTION')) return 'bg-neo-orange text-black'
  if (g.includes('DRAMA')) return 'bg-neo-yellow text-black'
  if (g.includes('SUPERHERO')) return 'bg-neo-blue text-black'
  if (g.includes('FANTASY')) return 'bg-neo-green text-black'
  if (g.includes('ROMANCE')) return 'bg-neo-pink text-black'
  return 'bg-white dark:bg-zinc-900 text-foreground'
}

export function MovieCard({ movie }: { movie: Movie }) {
  const colorClass = getGenreColor(movie.genre)
  const isComingSoon = movie.price === 0

  return (
    <Link href={isComingSoon ? "#" : `/movies/${movie.id}`}>
      <Card className="group cursor-pointer overflow-hidden neo-hover flex flex-col h-full bg-background border-4 border-foreground">
        <div className="relative aspect-[2/3] overflow-hidden border-b-4 border-foreground">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={movie.imageUrl}
            alt={movie.title}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-4 left-4 flex gap-2">
            {!isComingSoon && (
              <Badge variant="default" className="bg-foreground text-background border-2 border-foreground font-black">
                {movie.rating}
              </Badge>
            )}
            <Badge variant="secondary" className="bg-white text-black border-2 border-foreground font-black">
              {movie.genre}
            </Badge>
          </div>
        </div>
        <CardContent className={`p-4 flex flex-col flex-grow justify-between ${colorClass} border-t-0`}>
          <div>
            <h3 className="font-black text-2xl uppercase tracking-tighter leading-tight mb-2">
              {movie.title}
            </h3>
          </div>
          <div className="mt-4 font-black text-xl border-t-2 border-current pt-2 flex justify-between items-center">
            {isComingSoon ? (
              <span className="text-sm font-black uppercase bg-white text-black px-2 py-1 border-2 border-black rotate-1">COMING SOON</span>
            ) : (
              <span>${movie.price.toFixed(2)}</span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
