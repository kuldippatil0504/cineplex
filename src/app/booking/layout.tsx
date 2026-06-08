import { BookingStepper } from "@/components/BookingStepper"

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <BookingStepper />
      <div className="flex-1 container mx-auto px-4 pb-24">
        {children}
      </div>
    </div>
  )
}
