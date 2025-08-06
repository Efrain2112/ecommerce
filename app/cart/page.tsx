"use client"

import Image from "next/image"
import Link from "next/link"
import { useCartStore } from "@/lib/store"
import { useAuthStore } from "@/lib/auth-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Trash2 } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { AuthGuard } from "@/components/auth-guard"

export default function CartPage() {
  const { items, updateItemQuantity, removeItem, getTotalPrice } = useCartStore()
  const { isAuthenticated } = useAuthStore()

  const handleQuantityChange = (id: string, selectedSize: string | undefined, newQuantity: number) => {
    if (newQuantity < 1) newQuantity = 1
    updateItemQuantity(id, newQuantity, selectedSize)
  }

  const handleRemoveItem = (id: string, selectedSize: string | undefined) => {
    removeItem(id, selectedSize)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3 lg:gap-12">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Tu Carrito de Compras</CardTitle>
          </CardHeader>
          <CardContent>
            {!isAuthenticated ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">Inicia sesión para ver tu carrito de compras</p>
                <AuthGuard>
                  <Button>Iniciar Sesión</Button>
                </AuthGuard>
              </div>
            ) : items.length === 0 ? (
              <p className="text-muted-foreground">Tu carrito está vacío. ¡Explora nuestros productos!</p>
            ) : (
              <div className="grid gap-6">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.selectedSize}`}
                    className="flex items-center gap-4 border-b pb-4 last:border-b-0 last:pb-0"
                  >
                    <Image
                      src={item.imageUrl || "/placeholder.svg"}
                      alt={item.name}
                      width={80}
                      height={80}
                      className="aspect-square rounded-md object-cover"
                    />
                    <div className="grid flex-1 gap-1">
                      <h3 className="font-medium">{item.name}</h3>
                      {item.selectedSize && <p className="text-sm text-muted-foreground">Talla: {item.selectedSize}</p>}
                      <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          handleQuantityChange(item.id, item.selectedSize, Number.parseInt(e.target.value) || 1)
                        }
                        className="w-20"
                      />
                      <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(item.id, item.selectedSize)}>
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Eliminar</span>
                      </Button>
                    </div>
                    <div className="font-semibold">${(item.price * item.quantity).toFixed(2)}</div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
          {items.length > 0 && isAuthenticated && (
            <CardFooter className="flex justify-end pt-6">
              <AuthGuard
                fallback={
                  <Button className="w-full">
                    Iniciar Sesión para Continuar
                  </Button>
                }
              >
                <Button asChild>
                  <Link href="/checkout">Proceder al Pago</Link>
                </Button>
              </AuthGuard>
            </CardFooter>
          )}
        </Card>
      </div>
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Resumen del Pedido</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-muted-foreground">
              <span>Envío</span>
              <span>Gratis</span> {/* Placeholder for now */}
            </div>
            <Separator className="my-2" />
            <div className="flex items-center justify-between font-semibold">
              <span>Total</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
