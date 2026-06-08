"use client"

import { useRef } from "react"
import { mockMovies, mockComingSoonMovies } from "@/lib/data"
import { MovieCard } from "@/components/MovieCard"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function Home() {
  const sliderRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (sliderRef.current) {
      const scrollAmount = 320 // Width of card + gap
      sliderRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      })
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Banner */}
      <div className="mb-16 border-4 border-foreground p-8 bg-neo-yellow text-black neo-shadow-lg text-center transform -rotate-1 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-neo-pink opacity-20 rounded-full blur-2xl pointer-events-none" />
        <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-4 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
          NOW SHOWING
        </h1>
        <p className="text-xl md:text-3xl font-black uppercase tracking-tight bg-white border-2 border-black inline-block px-4 py-1 transform rotate-1">
          BRUTALLY GOOD CINEMATIC EXPERIENCE.
        </p>
      </div>

      {/* Movies Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {mockMovies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {/* Coming Soon Section */}
      <div className="mt-24">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
          <div className="border-4 border-foreground p-4 bg-neo-pink text-black neo-shadow transform -rotate-1 font-black text-3xl md:text-5xl uppercase tracking-tighter">
            COMING SOON
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => scroll("left")}
              className="w-12 h-12 flex items-center justify-center border-4 border-foreground bg-white text-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_0_rgba(0,0,0,1)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[0_0_0_0_rgba(0,0,0,1)] transition-all cursor-pointer"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-8 h-8 stroke-[3]" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-12 h-12 flex items-center justify-center border-4 border-foreground bg-white text-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_0_rgba(0,0,0,1)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[0_0_0_0_rgba(0,0,0,1)] transition-all cursor-pointer"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-8 h-8 stroke-[3]" />
            </button>
          </div>
        </div>

        {/* Coming Soon Slider */}
        <div className="relative">
          <div
            ref={sliderRef}
            className="flex gap-8 overflow-x-auto pb-8 pt-4 scrollbar-none snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {mockComingSoonMovies.map(movie => (
              <div key={movie.id} className="min-w-[280px] md:min-w-[320px] snap-start">
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
