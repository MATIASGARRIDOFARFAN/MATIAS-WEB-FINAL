"use client"

import { useState } from "react"
import { ShoppingCart, Smartphone, CreditCard, CheckCircle2 } from "lucide-react"
import type { Product } from "@/lib/data"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

const methods = [
  { id: "yape", label: "Yape", icon: Smartphone },
  { id: "plin", label: "Plin", icon: Smartphone },
  { id: "tarjeta", label: "Tarjeta", icon: CreditCard },
]

export function CheckoutDialog({ product }: { product: Product }) {
  const [open, setOpen] = useState(false)
  const [method, setMethod] = useState("yape")
  const [done, setDone] = useState(false)

  function reset() {
    setDone(false)
    setMethod("yape")
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o)
        if (!o) setTimeout(reset, 200)
      }}
    >
      <DialogTrigger asChild>
        <Button size="lg" className="gap-2">
          <ShoppingCart className="size-4" />
          Comprar ahora
        </Button>
      </DialogTrigger>
      <DialogContent>
        {done ? (
          <div className="flex flex-col items-center py-6 text-center">
            <CheckCircle2 className="size-14 text-primary" />
            <h2 className="mt-4 text-xl font-semibold">¡Compra confirmada!</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Coordina la entrega con {product.seller.name} en una de nuestras zonas seguras del campus.
            </p>
            <Button className="mt-6 w-full" onClick={() => setOpen(false)}>
              Entendido
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Finalizar compra</DialogTitle>
              <DialogDescription>Elige tu método de pago preferido.</DialogDescription>
            </DialogHeader>

            <div className="flex items-center gap-3 rounded-lg border border-border bg-secondary/50 p-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{product.title}</p>
                <p className="text-xs text-muted-foreground">{product.condition}</p>
              </div>
              <p className="font-bold text-primary">S/ {product.price}</p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {methods.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMethod(m.id)}
                  className={cn(
                    "flex flex-col items-center gap-1.5 rounded-lg border-2 p-3 text-sm font-medium transition-colors",
                    method === m.id
                      ? "border-primary bg-accent text-primary"
                      : "border-border text-muted-foreground hover:border-primary/40",
                  )}
                >
                  <m.icon className="size-5" />
                  {m.label}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-border pt-3 text-sm">
              <span className="text-muted-foreground">Total</span>
              <span className="text-lg font-bold text-primary">S/ {product.price}</span>
            </div>

            <Button size="lg" className="w-full" onClick={() => setDone(true)}>
              Pagar con {methods.find((m) => m.id === method)?.label}
            </Button>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
