"use client"

import { mockCinemas, mockShowtimes, mockMovies } from "@/lib/data"
import { Badge } from "@/components/ui/badge"
import { MapPin, Film, Coffee, ShieldCheck } from "lucide-react"
import Link from "next/link"

const cinemaAmenities: Record<string, { label: string; icon: React.ComponentType<{ className?: string }>; color: string }[]> = {
  'c1': [
    { label: 'IMAX LASER', icon: Film, color: 'bg-neo-yellow' },
    { label: 'DOLBY ATMOS', icon: ShieldCheck, color: 'bg-neo-cyan' },
    { label: 'RECLINERS', icon: Coffee, color: 'bg-neo-pink' }
  ],
  'c2': [
    { label: 'IMAX 3D', icon: Film, color: 'bg-neo-blue text-white' },
    { label: 'VIP SUITES', icon: ShieldCheck, color: 'bg-neo-green' },
    { label: 'BAR & LOUNGE', icon: Coffee, color: 'bg-neo-purple' }
  ],
  'c3': [
    { label: '4K PROJECTION', icon: Film, color: 'bg-neo-orange' },
    { label: 'BRUTAL SOUND', icon: ShieldCheck, color: 'bg-neo-pink' },
    { label: 'INDIE SNACKS', icon: Coffee, color: 'bg-neo-yellow' }
  ]
}

const cinemaColors: Record<string, string> = {
  'c1': 'bg-neo-cyan border-neo-blue',
  'c2': 'bg-neo-pink border-neo-pink',
  'c3': 'bg-neo-green border-neo-green'
}

export default function CinemasPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Title block */}
      <div className="mb-16 border-4 border-foreground p-8 bg-neo-purple text-black neo-shadow-lg text-center transform rotate-1">
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
          OUR LOCATIONS
        </h1>
        <p className="text-lg md:text-xl font-bold uppercase tracking-wide">
          Brutal concrete, premium projection, and absolute comfort.
        </p>
      </div>

      <div className="grid gap-12">
        {mockCinemas.map((cinema, idx) => {
          const amenities = cinemaAmenities[cinema.id] || []
          const showtimes = mockShowtimes[cinema.id] || []
          const colorClass = cinemaColors[cinema.id] || 'bg-white'

          return (
            <div
              key={cinema.id}
              className="grid md:grid-cols-3 border-4 border-foreground neo-shadow bg-white dark:bg-zinc-900 overflow-hidden"
            >
              {/* Left Column: Title & Amenities */}
              <div className={`p-8 border-b-4 md:border-b-0 md:border-r-4 border-foreground ${colorClass} flex flex-col justify-between`}>
                <div>
                  <div className="bg-white border-2 border-black inline-block px-3 py-1 font-black text-xs uppercase tracking-wider mb-4 rotate-1">
                    CINEFLOW EXCLUSIVE
                  </div>
                  <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter leading-none mb-2 text-black">
                    {cinema.name}
                  </h2>
                  <p className="font-bold flex items-center gap-1 text-black/80 text-sm uppercase">
                    <MapPin className="w-4 h-4 shrink-0" /> {cinema.location}
                  </p>
                </div>

                <div className="mt-8">
                  <h3 className="font-black text-xs uppercase tracking-widest text-black mb-3 border-b border-black pb-1">
                    THEATRE AMENITIES
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {amenities.map((item, i) => (
                      <span
                        key={i}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-black uppercase border-2 border-black ${item.color}`}
                      >
                        <item.icon className="w-3.5 h-3.5" />
                        {item.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Middle Column: Playing Today */}
              <div className="p-8 border-b-4 md:border-b-0 md:border-r-4 border-foreground flex flex-col justify-between bg-zinc-50 dark:bg-zinc-800/40">
                <div>
                  <h3 className="font-black text-xl uppercase tracking-tighter mb-4 border-b-2 border-foreground pb-2">
                    NOW PLAYING TODAY
                  </h3>
                  <div className="space-y-4">
                    {mockMovies.slice(idx * 3, idx * 3 + 3).map((movie) => (
                      <div key={movie.id} className="flex justify-between items-center bg-white dark:bg-zinc-900 border-2 border-foreground p-3 shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
                        <div>
                          <div className="font-black text-sm uppercase tracking-tight">{movie.title}</div>
                          <div className="text-xs font-bold text-muted-foreground">{movie.genre}</div>
                        </div>
                        <Badge className="bg-neo-yellow text-black border border-black font-black text-[10px]">
                          {movie.rating}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="font-black text-xs uppercase tracking-wider mb-2">Showtimes:</h4>
                  <div className="flex flex-wrap gap-2">
                    {showtimes.map((st) => (
                      <span
                        key={st.id}
                        className="bg-foreground text-background font-black text-xs px-3 py-1.5 border border-foreground"
                      >
                        {st.time}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Mini Map Mockup */}
              <div className="p-8 flex flex-col justify-between bg-white dark:bg-zinc-950">
                <div>
                  <h3 className="font-black text-xl uppercase tracking-tighter mb-4 border-b-2 border-foreground pb-2">
                    THEATRE MAP
                  </h3>
                  {/* Stylized Ascii/Grid Map */}
                  <div className="border-4 border-foreground bg-neo-yellow/10 dark:bg-zinc-900 p-4 font-mono text-[10px] leading-tight text-center relative overflow-hidden select-none border-dashed">
                    <div className="text-xs font-black uppercase mb-2 border-b-2 border-dashed border-foreground pb-1 bg-neo-yellow text-black">
                      LOCATION RADAR
                    </div>
                    <div>[ NORTH AVE ]</div>
                    <div className="my-1 text-muted-foreground">|</div>
                    <div className="flex justify-center items-center gap-1 font-bold">
                      <span>WEST DR</span>
                      <span className="bg-neo-pink text-black border border-black px-1 py-0.5 animate-pulse">
                        THEATRE
                      </span>
                      <span>EAST ST</span>
                    </div>
                    <div className="my-1 text-muted-foreground">|</div>
                    <div>[ METRO HUB ]</div>
                    <div className="absolute bottom-1 right-2 text-[9px] text-muted-foreground">GPS 2.4.9</div>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-xs text-muted-foreground font-bold mb-4">
                    Open daily: 10:00 AM - 12:00 AM. Parking is validated inside.
                  </p>
                  <Link
                    href="/"
                    className="w-full text-center inline-block bg-neo-orange hover:bg-orange-500 text-black font-black uppercase text-sm py-3 border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[0_0_0_0_rgba(0,0,0,1)] transition-all"
                  >
                    SELECT MOVIE & BOOK
                  </Link>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
