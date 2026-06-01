import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Messenger } from "@/components/messenger"

export const metadata = {
  title: "Mensajes · USMP Market",
}

export default function MessagesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <h1 className="mb-4 text-2xl font-bold">Mensajes</h1>
          <Messenger />
        </div>
      </main>
      <Footer />
    </div>
  )
}
