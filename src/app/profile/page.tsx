"use client"

import { useState } from "react"
import {
  Ticket,
  Clock,
  Popcorn,
  Flame,
  MapPin,
  Calendar,
  Settings,
  Bell
} from "lucide-react"

export default function ProfilePage() {
  const [notifications, setNotifications] = useState(true)
  const [favCinema, setFavCinema] = useState("NEO IMAX - MIDTOWN")

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Title */}
      <div className="mb-16 border-4 border-foreground p-8 bg-neo-yellow text-black neo-shadow-lg text-center transform -rotate-1">
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-2 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
          MEMBER DASHBOARD
        </h1>
        <p className="text-lg md:text-xl font-bold uppercase tracking-tight">
          Welcome back, Alex. Keep watching brutally good movies.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: VIP Card & Settings */}
        <div className="space-y-12 lg:col-span-1">
          {/* VIP Card */}
          <div className="border-4 border-foreground bg-neo-pink text-black p-6 neo-shadow relative overflow-hidden flex flex-col justify-between h-[360px] transform rotate-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-20 rounded-full blur-xl pointer-events-none" />
            <div>
              <div className="flex justify-between items-start">
                <span className="bg-black text-white border border-black font-black text-xs px-2 py-1 uppercase tracking-widest">
                  VIP CINEPHILE
                </span>
                <span className="font-mono text-sm font-black">NO. 8923 1029</span>
              </div>
              <h2 className="text-3xl font-black uppercase tracking-tighter mt-8 leading-none">
                ALEX MERCER
              </h2>
              <p className="font-bold text-xs uppercase tracking-wide text-black/70">
                Member since May 2025
              </p>
            </div>

            <div className="mt-8 flex justify-between items-end">
              <div>
                <div className="text-xs uppercase font-black text-black/70">Points Balance</div>
                <div className="text-4xl font-black leading-none">4,850</div>
              </div>
              <div>
                <div className="text-xs uppercase font-black text-black/70 text-right">Active Tickets</div>
                <div className="text-3xl font-black leading-none text-right">02</div>
              </div>
            </div>

            {/* Barcode Mockup */}
            <div className="bg-white border-2 border-black p-2 mt-4 flex items-center justify-between">
              <div className="flex gap-0.5 h-10 w-full bg-[linear-gradient(90deg,black_2px,transparent_2px,black_4px,transparent_4px,black_8px,transparent_8px,black_1px,transparent_1px,black_6px,transparent_6px)]" />
              <span className="font-mono text-[9px] font-bold tracking-widest ml-4">CINEFLOW</span>
            </div>
          </div>

          {/* Preferences Box */}
          <div className="border-4 border-foreground bg-white dark:bg-zinc-900 p-6 neo-shadow">
            <h3 className="font-black text-2xl uppercase tracking-tighter mb-6 border-b-4 border-foreground pb-2 flex items-center gap-2">
              <Settings className="w-6 h-6" /> Preferences
            </h3>

            <div className="space-y-6">
              {/* Notification toggle */}
              <div className="flex items-center justify-between border-2 border-foreground p-3 bg-zinc-50 dark:bg-zinc-800">
                <span className="font-black text-xs uppercase tracking-wider flex items-center gap-2">
                  <Bell className="w-4 h-4" /> Push Notifications
                </span>
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={`w-12 h-6 border-2 border-foreground relative transition-colors ${notifications ? "bg-neo-green" : "bg-zinc-300 dark:bg-zinc-700"}`}
                >
                  <div
                    className={`w-4 h-4 border-2 border-foreground bg-white absolute top-0.5 transition-all ${notifications ? "right-0.5" : "left-0.5"}`}
                  />
                </button>
              </div>

              {/* Fav Cinema select */}
              <div className="border-2 border-foreground p-3 bg-zinc-50 dark:bg-zinc-800">
                <label className="font-black text-xs uppercase tracking-wider block mb-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> Default Cinema
                </label>
                <select
                  value={favCinema}
                  onChange={(e) => setFavCinema(e.target.value)}
                  className="w-full bg-white dark:bg-zinc-900 border-2 border-foreground p-2 font-black text-xs uppercase cursor-pointer"
                >
                  <option value="CINEPLEX GRAND - DOWNTOWN">CINEPLEX GRAND - DOWNTOWN</option>
                  <option value="NEO IMAX - MIDTOWN">NEO IMAX - MIDTOWN</option>
                  <option value="THE BRUTALIST THEATER - EAST SIDE">THE BRUTALIST THEATER - EAST SIDE</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right Columns: Stats & Tickets */}
        <div className="lg:col-span-2 space-y-12">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="border-4 border-foreground p-4 bg-neo-cyan text-black neo-shadow flex flex-col justify-between">
              <Ticket className="w-8 h-8 stroke-[2.5]" />
              <div className="mt-8">
                <div className="text-[10px] font-black uppercase text-black/60">Movies Watched</div>
                <div className="text-3xl font-black">42</div>
              </div>
            </div>

            <div className="border-4 border-foreground p-4 bg-neo-pink text-black neo-shadow flex flex-col justify-between">
              <Clock className="w-8 h-8 stroke-[2.5]" />
              <div className="mt-8">
                <div className="text-[10px] font-black uppercase text-black/60">Hours Streamed</div>
                <div className="text-3xl font-black">94h</div>
              </div>
            </div>

            <div className="border-4 border-foreground p-4 bg-neo-green text-black neo-shadow flex flex-col justify-between">
              <Popcorn className="w-8 h-8 stroke-[2.5]" />
              <div className="mt-8">
                <div className="text-[10px] font-black uppercase text-black/60">Snacks Ordered</div>
                <div className="text-3xl font-black">128</div>
              </div>
            </div>

            <div className="border-4 border-foreground p-4 bg-neo-purple text-black neo-shadow flex flex-col justify-between">
              <Flame className="w-8 h-8 stroke-[2.5]" />
              <div className="mt-8">
                <div className="text-[10px] font-black uppercase text-black/60">Favorite Genre</div>
                <div className="text-3xl font-black">SCI-FI</div>
              </div>
            </div>
          </div>

          {/* Active Tickets (Ticket Stubs) */}
          <div className="border-4 border-foreground bg-white dark:bg-zinc-900 p-8 neo-shadow">
            <h3 className="font-black text-2xl uppercase tracking-tighter mb-8 border-b-4 border-foreground pb-2 flex items-center gap-2">
              <Ticket className="w-6 h-6" /> Active Ticket Stubs
            </h3>

            <div className="grid gap-8">
              {/* Ticket Stub 1 */}
              <div className="border-4 border-foreground bg-neo-yellow text-black grid grid-cols-1 md:grid-cols-4 overflow-hidden relative shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
                {/* Dotted Tear line */}
                <div className="hidden md:block absolute right-[25%] top-0 bottom-0 border-l-4 border-dashed border-foreground" />
                
                {/* Main Info */}
                <div className="p-6 md:col-span-3 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="bg-black text-white border border-black font-black text-[10px] px-2 py-0.5 uppercase tracking-widest">
                        ADMIT ONE
                      </span>
                      <span className="font-black text-xs uppercase flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> TODAY, June 4 @ 20:15
                      </span>
                    </div>
                    <h4 className="text-3xl font-black uppercase tracking-tighter leading-none mt-2">
                      NEON DREAMS
                    </h4>
                    <p className="font-bold text-xs uppercase text-black/80 mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 shrink-0" /> NEO IMAX - MIDTOWN
                    </p>
                  </div>

                  <div className="flex gap-8">
                    <div>
                      <span className="text-[10px] font-black uppercase text-black/60 block">SEAT CODE</span>
                      <span className="font-black text-lg">ROW E, SEATS 5, 6</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase text-black/60 block">ORDER ID</span>
                      <span className="font-black text-lg">#CINE-90184</span>
                    </div>
                  </div>
                </div>

                {/* Stub Portion */}
                <div className="bg-white p-6 md:col-span-1 border-t-4 md:border-t-0 md:border-l-0 border-foreground flex flex-col justify-between items-center text-center">
                  <div className="font-mono text-xs font-black uppercase">
                    CINEFLOW STUB
                  </div>
                  
                  {/* Miniature barcode */}
                  <div className="w-full flex gap-0.5 h-8 bg-[linear-gradient(90deg,black_2px,transparent_2px,black_4px,transparent_4px,black_6px,transparent_6px)] my-4" />
                  
                  <button className="w-full bg-black text-white font-black text-xs py-2 uppercase border-2 border-black hover:bg-zinc-800 transition-colors">
                    PRINT PASS
                  </button>
                </div>
              </div>

              {/* Ticket Stub 2 */}
              <div className="border-4 border-foreground bg-neo-cyan text-black grid grid-cols-1 md:grid-cols-4 overflow-hidden relative shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
                {/* Dotted Tear line */}
                <div className="hidden md:block absolute right-[25%] top-0 bottom-0 border-l-4 border-dashed border-foreground" />
                
                {/* Main Info */}
                <div className="p-6 md:col-span-3 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="bg-black text-white border border-black font-black text-[10px] px-2 py-0.5 uppercase tracking-widest">
                        ADMIT ONE
                      </span>
                      <span className="font-black text-xs uppercase flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> TOMORROW, June 5 @ 17:30
                      </span>
                    </div>
                    <h4 className="text-3xl font-black uppercase tracking-tighter leading-none mt-2">
                      THE SILENT ECHO
                    </h4>
                    <p className="font-bold text-xs uppercase text-black/80 mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 shrink-0" /> CINEPLEX GRAND - DOWNTOWN
                    </p>
                  </div>

                  <div className="flex gap-8">
                    <div>
                      <span className="text-[10px] font-black uppercase text-black/60 block">SEAT CODE</span>
                      <span className="font-black text-lg">ROW C, SEAT 8</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase text-black/60 block">ORDER ID</span>
                      <span className="font-black text-lg">#CINE-90223</span>
                    </div>
                  </div>
                </div>

                {/* Stub Portion */}
                <div className="bg-white p-6 md:col-span-1 border-t-4 md:border-t-0 md:border-l-0 border-foreground flex flex-col justify-between items-center text-center">
                  <div className="font-mono text-xs font-black uppercase">
                    CINEFLOW STUB
                  </div>
                  
                  {/* Miniature barcode */}
                  <div className="w-full flex gap-0.5 h-8 bg-[linear-gradient(90deg,black_2px,transparent_2px,black_4px,transparent_4px,black_6px,transparent_6px)] my-4" />
                  
                  <button className="w-full bg-black text-white font-black text-xs py-2 uppercase border-2 border-black hover:bg-zinc-800 transition-colors">
                    PRINT PASS
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
