import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Link from 'next/link'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { ThemeToggle } from '@/components/ThemeToggle'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'CineFlow - Premium Movie Booking',
  description: 'Book your movie tickets with a neo-brutalist experience.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans min-h-screen flex flex-col`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <header className="border-b-4 border-foreground p-6 bg-white dark:bg-zinc-900 sticky top-0 z-50">
            <div className="container mx-auto flex items-center justify-between">
              <div className="flex items-center gap-8">
                <Link href="/" className="font-black text-3xl tracking-tighter uppercase inline-block bg-neo-yellow text-black border-4 border-foreground p-2 px-4 shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-[0_0_0_0_rgba(0,0,0,1)] transition-all">
                  CineFlow
                </Link>
                <nav className="hidden md:flex gap-6 font-bold uppercase tracking-tight">
                  <Link href="/" className="hover:underline underline-offset-4">Movies</Link>
                  <Link href="/cinemas" className="hover:underline underline-offset-4">Cinemas</Link>
                  <Link href="/profile" className="hover:underline underline-offset-4">Profile</Link>
                </nav>
              </div>
              <div className="flex items-center gap-4">
                <nav className="md:hidden flex gap-4 font-bold uppercase tracking-tight text-sm mr-2">
                  <Link href="/cinemas" className="hover:underline">Cinemas</Link>
                  <Link href="/profile" className="hover:underline">Profile</Link>
                </nav>
                <ThemeToggle />
              </div>
            </div>
          </header>
          <main className="flex-1 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] dark:bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-10 dark:bg-opacity-5">
            {children}
          </main>
          <footer className="border-t-4 border-foreground p-8 bg-white dark:bg-zinc-900 mt-auto">
            <div className="container mx-auto text-center font-bold uppercase">
              <p>&copy; {new Date().getFullYear()} CineFlow. Brutally good movies.</p>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  )
}
