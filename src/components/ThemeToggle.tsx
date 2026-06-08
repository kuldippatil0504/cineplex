"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { Sun, Moon } from "lucide-react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Avoid hydration mismatch by waiting until mounted
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="w-10 h-10 border-2 border-foreground bg-zinc-100 dark:bg-zinc-800" />
    )
  }

  const isDark = theme === "dark"

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="w-12 h-12 flex items-center justify-center border-4 border-foreground bg-neo-yellow text-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_0_rgba(0,0,0,1)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[0_0_0_0_rgba(0,0,0,1)] transition-all cursor-pointer"
      aria-label="Toggle theme"
    >
      {isDark ? (
        <Sun className="w-6 h-6 fill-current stroke-current" />
      ) : (
        <Moon className="w-6 h-6 fill-current stroke-current" />
      )}
    </button>
  )
}
