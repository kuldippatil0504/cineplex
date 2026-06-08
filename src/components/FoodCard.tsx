import { CartItem } from "@/store/useBookingStore"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Minus, Plus } from "lucide-react"

interface FoodCardProps {
  item: CartItem
  onAdd: () => void
  onRemove: () => void
  onUpdateQuantity: (quantity: number) => void
}

export function FoodCard({ item, onAdd, onRemove, onUpdateQuantity }: FoodCardProps) {
  return (
    <Card className="neo-border bg-white dark:bg-zinc-900 overflow-hidden flex flex-col">
      <div className="relative h-48 border-b-2 border-foreground">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>
      <CardContent className="p-4 flex-grow flex flex-col justify-between">
        <div>
          <h3 className="font-black text-xl uppercase tracking-tighter mb-2">{item.name}</h3>
          <p className="font-bold text-lg">${item.price.toFixed(2)}</p>
        </div>
        
        <div className="mt-4 flex items-center justify-between">
          {item.quantity > 0 ? (
            <div className="flex items-center gap-4">
              <Button size="icon" variant="outline" onClick={() => {
                if (item.quantity === 1) {
                  onRemove()
                } else {
                  onUpdateQuantity(item.quantity - 1)
                }
              }}>
                <Minus className="h-4 w-4" />
              </Button>
              <span className="font-bold text-xl">{item.quantity}</span>
              <Button size="icon" variant="outline" onClick={() => onUpdateQuantity(item.quantity + 1)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <Button onClick={onAdd} className="w-full uppercase font-black">
              Add to Cart
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
