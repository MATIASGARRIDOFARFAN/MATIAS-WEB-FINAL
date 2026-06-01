"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { AlertCircle, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

function validateEmail(email: string) {
  return /^[^\s@]+@usmp\.pe$/i.test(email.trim())
}

export function AuthForm() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!validateEmail(email)) {
      setError("Solo se permiten correos institucionales con terminación @usmp.pe")
      return
    }
    setError("")
    router.push("/")
  }

  return (
    <Tabs defaultValue="login" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="login">Iniciar sesión</TabsTrigger>
        <TabsTrigger value="register">Registrarse</TabsTrigger>
      </TabsList>

      <TabsContent value="login" className="mt-6">
        <h2 className="text-xl font-semibold">Bienvenido de vuelta</h2>
        <p className="mt-1 text-sm text-muted-foreground">Ingresa con tu correo institucional.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <EmailField email={email} setEmail={setEmail} error={error} />
          <div className="space-y-2">
            <Label htmlFor="pwd">Contraseña</Label>
            <Input id="pwd" type="password" placeholder="••••••••" required />
          </div>
          <div className="text-right">
            <button type="button" className="text-xs text-primary hover:underline">
              ¿Olvidaste tu contraseña?
            </button>
          </div>
          <Button type="submit" className="w-full">
            Iniciar sesión
          </Button>
        </form>
      </TabsContent>

      <TabsContent value="register" className="mt-6">
        <h2 className="text-xl font-semibold">Crea tu cuenta</h2>
        <p className="mt-1 text-sm text-muted-foreground">Verificaremos tu correo @usmp.pe.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nombre completo</Label>
            <Input id="name" placeholder="Tu nombre" required />
          </div>
          <EmailField email={email} setEmail={setEmail} error={error} />
          <div className="space-y-2">
            <Label htmlFor="rpwd">Contraseña</Label>
            <Input id="rpwd" type="password" placeholder="Mínimo 8 caracteres" required />
          </div>
          <Button type="submit" className="w-full">
            Crear cuenta
          </Button>
          <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="size-3.5 text-primary" />
            Tu perfil mostrará el badge de Estudiante Verificado
          </p>
        </form>
      </TabsContent>
    </Tabs>
  )
}

function EmailField({
  email,
  setEmail,
  error,
}: {
  email: string
  setEmail: (v: string) => void
  error: string
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor="email">Correo institucional</Label>
      <Input
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="codigo@usmp.pe"
        required
        aria-invalid={!!error}
      />
      {error && (
        <p className="flex items-start gap-1.5 text-xs text-destructive">
          <AlertCircle className="mt-0.5 size-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}
