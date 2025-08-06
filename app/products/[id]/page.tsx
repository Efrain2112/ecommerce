"use client"

import Image from "next/image"
import { notFound } from "next/navigation"
import { useState } from "react"
import { products } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useCartStore } from "@/lib/store"
import { useToast } from "@/hooks/use-toast"
import { AuthGuard } from "@/components/auth-guard"

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id)
  const { addItem } = useCartStore()
  const { toast } = useToast()

  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product?.sizes ? product.sizes[0] : undefined)
  const [mainImage, setMainImage] = useState(product?.imageUrl || "/placeholder.svg")

  if (!product) {
    notFound()
  }

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      toast({
        title: "Error",
        description: "Por favor, selecciona una talla.",
        variant: "destructive",
      })
      return
    }
    addItem(product, quantity, selectedSize)
    toast({
      title: "Producto añadido",
      description: `${quantity}x ${product.name} ${selectedSize ? `(Talla: ${selectedSize})` : ""} añadido al carrito.`,
    })
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-start">
      <div className="grid gap-4">
        <Image
          src={mainImage || "/placeholder.svg"}
          alt={product.name}
          width={600}
          height={600}
          className="aspect-square w-full rounded-lg object-cover"
          priority
        />
        {product.additionalImages && product.additionalImages.length > 0 && (
          <div className="grid grid-cols-4 gap-2 overflow-x-auto pb-2">
            <button
              onClick={() => setMainImage(product.imageUrl)}
              className={`relative h-20 w-20 overflow-hidden rounded-lg border-2 ${
                mainImage === product.imageUrl ? "border-primary" : "border-transparent"
              }`}
            >
              <Image
                src={product.imageUrl || "/placeholder.svg"}
                alt={product.name}
                layout="fill"
                objectFit="cover"
                className="rounded-lg"
              />
              <span className="sr-only">Ver imagen principal</span>
            </button>
            {product.additionalImages.map((img, index) => (
              <button
                key={index}
                onClick={() => setMainImage(img)}
                className={`relative h-20 w-20 overflow-hidden rounded-lg border-2 ${
                  mainImage === img ? "border-primary" : "border-transparent"
                }`}
              >
                <Image
                  src={img || "/placeholder.svg"}
                  alt={`${product.name} - vista ${index + 1}`}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-lg"
                />
                <span className="sr-only">Ver imagen adicional {index + 1}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="grid gap-6">
        <div>
          <h1 className="text-3xl font-bold lg:text-4xl">{product.name}</h1>
          <p className="mt-2 text-2xl font-semibold text-gray-900 dark:text-gray-100">${product.price.toFixed(2)}</p>
          <p className="mt-4 text-gray-600 dark:text-gray-300">{product.description}</p>
        </div>
        <div className="grid gap-4">
          {product.sizes && product.sizes.length > 0 && (
            <div className="grid gap-2">
              <Label htmlFor="size">Talla</Label>
              <Select value={selectedSize} onValueChange={setSelectedSize}>
                <SelectTrigger id="size" className="w-[180px]">
                  <SelectValue placeholder="Selecciona una talla" />
                </SelectTrigger>
                <SelectContent>
                  {product.sizes.map((size) => (
                    <SelectItem key={size} value={size}>
                      {size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
          <div className="grid gap-2">
            <Label htmlFor="quantity">Cantidad</Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number.parseInt(e.target.value) || 1))}
              className="w-24"
            />
          </div>
          <AuthGuard
            fallback={
              <Button size="lg" className="w-full">
                Iniciar Sesión para Comprar
              </Button>
            }
          >
            <Button size="lg" onClick={handleAddToCart}>
              Agregar al Carrito
            </Button>
          </AuthGuard>
        </div>
      </div>
    </div>
  )
}
