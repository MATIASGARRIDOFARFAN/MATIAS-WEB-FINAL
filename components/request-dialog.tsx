"use client"

import { useState } from "react"
import { Repeat, ShoppingCart, CheckCircle2, Mail, ShieldCheck } from "lucide-react"
import type { Product } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog"

export function RequestDialog({
  product,
  mode,
}: {
  product: Product
  mode: "compra" | "intercambio"
}) {
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState(false)
  const [message, setMessage] = useState(
    mode === "intercambio"
      ? `Hola, me interesa intercambiar por "${product.title}". Te propongo coordinar la entrega en una zona segura del campus.`
      : `Hola, estoy interesado/a en "${product.title}". ¿Sigue disponible para coordinar la entrega?`,
  )

  const isExchange = mode === "intercambio"

  function reset() {
    setDone(false)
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
        <Button
          size="lg"
          variant={isExchange ? "outline" : "default"}
          className="gap-2"
        >
          {isExchange ? <Repeat className="size-4" /> : <ShoppingCart className="size-4" />}
          {isExchange ? "Proponer intercambio" : "Solicitar material"}
        </Button>
      </DialogTrigger>
      <DialogContent>
        {done ? (
          <div className="flex flex-col items-center py-6 text-center">
            <CheckCircle2 className="size-14 text-primary" />
            <h2 className="mt-4 text-xl font-semibold">Solicitud enviada</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Registramos tu solicitud y notificamos a {product.seller.name} a su correo institucional. Recibirás la
              respuesta en tu bandeja <span className="font-medium text-foreground">@usmp.pe</span> y en Mensajes.
            </p>
            <Button className="mt-6 w-full" onClick={() => setOpen(false)}>
              Entendido
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>{isExchange ? "Proponer intercambio" : "Solicitar material"}</DialogTitle>
              <DialogDescription>
                Tu solicitud se enviará al correo institucional del propietario. La comunicación es 100% interna.
              </DialogDescription>
            </DialogHeader>

            <div className="flex items-center gap-2 rounded-lg border border-border bg-accent/50 p-3 text-sm text-primary">
              <ShieldCheck className="size-4 shrink-0" />
              <span>
                Por tu seguridad, no compartimos ni solicitamos números de teléfono. Toda coordinación es por correo
                institucional.
              </span>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-border bg-secondary/50 p-3">
              <Mail className="size-4 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{product.seller.name}</p>
                <p className="truncate text-xs text-muted-foreground">{product.seller.email}</p>
              </div>
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="req-msg">Mensaje</Label>
              <Textarea
                id="req-msg"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <Button size="lg" className="w-full gap-2" onClick={() => setDone(true)} disabled={!message.trim()}>
              <Mail className="size-4" />
              Enviar solicitud por correo institucional
            </Button>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
