import Image from "next/image"
import Link from "next/link"
import {
  ShieldCheck,
  Star,
  Eye,
  MessageCircle,
  ShoppingBag,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { products } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export const metadata = {
  title: "Mi perfil · USMP Market",
}

export default function ProfilePage() {
  const seller = products[0].seller
  const myProducts = products.filter((p) => p.seller.id === seller.id)

  const stats = [
    { label: "Vistas totales", value: myProducts.reduce((a, p) => a + p.views, 0), icon: Eye },
    { label: "Ventas", value: seller.sales, icon: ShoppingBag },
    { label: "Mensajes", value: 14, icon: MessageCircle },
    { label: "Calificación", value: seller.rating, icon: Star },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          {/* Header */}
          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center">
            <Avatar className="size-20">
              <AvatarImage src={seller.avatar || "/placeholder.svg"} alt={seller.name} />
              <AvatarFallback>{seller.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold">{seller.name}</h1>
                <ShieldCheck className="size-5 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">
                {seller.career} · {seller.faculty}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {seller.badges.map((b) => (
                  <Badge key={b} variant="secondary" className="rounded-full text-xs font-normal">
                    {b}
                  </Badge>
                ))}
              </div>
            </div>
            <Button asChild className="gap-1.5">
              <Link href="/publicar">
                <Plus className="size-4" />
                Publicar producto
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-border bg-card p-4">
                <s.icon className="size-5 text-primary" />
                <p className="mt-2 text-2xl font-bold">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Listings */}
          <h2 className="mb-3 mt-8 text-lg font-semibold">Mis publicaciones</h2>
          <div className="overflow-hidden rounded-xl border border-border">
            {myProducts.map((p, i) => (
              <div
                key={p.id}
                className={`flex items-center gap-4 bg-card p-3 ${i !== 0 ? "border-t border-border" : ""}`}
              >
                <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-secondary">
                  <Image src={p.images[0] || "/placeholder.svg"} alt={p.title} fill className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <Link href={`/producto/${p.id}`} className="line-clamp-1 font-medium hover:text-primary">
                    {p.title}
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    S/ {p.price} · {p.views} vistas · {p.favorites} favoritos
                  </p>
                </div>
                <Badge variant="secondary" className="hidden rounded-full sm:inline-flex">
                  Activo
                </Badge>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" aria-label="Editar">
                    <Pencil className="size-4" />
                  </Button>
                  <Button variant="ghost" size="icon" aria-label="Eliminar">
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
