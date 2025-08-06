"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useCartStore } from "@/lib/store"
import { useAuthStore } from "@/lib/auth-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { AuthGuard } from "@/components/auth-guard"

export default function CheckoutPage() {
  const { items, getTotalPrice, clearCart } = useCartStore()
  const { user, isAuthenticated } = useAuthStore()
  const router = useRouter()
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    email: "",
    phone: "",
  })

  // Pre-fill form with user data if authenticated
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name,
        email: user.email
      }))
    }
  }, [user])

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/cart')
    }
  }, [isAuthenticated, router])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    setFormData((prev) => ({ ...prev, [id]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (items.length === 0) {
      toast({
        title: "Carrito Vacío",
        description: "No puedes realizar un pedido con el carrito vacío.",
        variant: "destructive",
      })
      return
    }

    // Simulate order generation
    const order = {
      id: `ORD-${Date.now()}`,
      date: new Date().toISOString(),
      customer: formData,
      items: items,
      total: getTotalPrice(),
      status: "Pendiente",
    }

    // Store order in localStorage (MVP backend simulation)
    const existingOrders = JSON.parse(localStorage.getItem("orders") || "[]")
    localStorage.setItem("orders", JSON.stringify([...existingOrders, order]))

    clearCart()

    toast({
      title: "¡Pedido Confirmado!",
      description: `Tu pedido #${order.id} ha sido recibido.`,
    })

    router.push("/") // Redirect to home or a confirmation page
  }

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <h1 className="text-2xl font-bold mb-4">Acceso Requerido</h1>
        <p className="text-muted-foreground mb-6">Necesitas iniciar sesión para acceder al checkout.</p>
        <AuthGuard>
          <Button>Iniciar Sesión</Button>
        </AuthGuard>
      </div>
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3 lg:gap-12">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Información de Envío</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4" onSubmit={handleSubmit}>
              <div className="grid gap-2">
                <Label htmlFor="name">Nombre Completo</Label>
                <Input id="name" placeholder="Tu nombre" value={formData.name} onChange={handleInputChange} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="address">Dirección</Label>
                <Input
                  id="address"
                  placeholder="Calle, número, ciudad, código postal"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@ejemplo.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Teléfono</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+34 123 456 789"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <Button type="submit" size="lg" className="w-full mt-4">
                Confirmar Compra
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Resumen del Pedido</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              {items.length === 0 ? (
                <p className="text-muted-foreground">No hay productos en el carrito.</p>
              ) : (
                items.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex items-center justify-between">
                    <span className="text-sm">
                      {item.quantity}x {item.name} {item.selectedSize ? `(${item.selectedSize})` : ""}
                    </span>
                    <span className="text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))
              )}
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-muted-foreground">
              <span>Envío</span>
              <span>Gratis</span>
            </div>
            <Separator className="my-2" />
            <div className="flex items-center justify-between font-semibold text-lg">
              <span>Total</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>
          </CardContent>
          <CardFooter>
            <p className="text-xs text-muted-foreground">
              Al confirmar la compra, aceptas nuestros términos y condiciones.
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
