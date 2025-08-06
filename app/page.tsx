"use client"

import { useState, useMemo } from "react"
import { ProductCard } from "@/components/product-card"
import { products, categories } from "@/lib/data"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DemoInfo } from "@/components/demo-info"

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState<string>("")

  const filteredProducts = useMemo(() => {
    let filtered = products

    if (selectedCategory !== "all") {
      filtered = filtered.filter((product) => product.category === selectedCategory)
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    return filtered
  }, [selectedCategory, searchTerm])

  return (
    <div className="space-y-6">
      <DemoInfo />
      <div className="grid gap-6 md:grid-cols-[240px_1fr] lg:gap-10">
      <aside className="flex flex-col gap-4 rounded-lg border bg-card p-4 text-card-foreground shadow-sm">
        <h2 className="text-lg font-semibold">Filtros</h2>
        <div className="grid gap-2">
          <Label htmlFor="category-filter" className="text-base">
            Categoría
          </Label>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger id="category-filter">
              <SelectValue placeholder="Seleccionar categoría" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="search-input" className="text-base">
            Buscar
          </Label>
          <Input
            id="search-input"
            type="text"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </aside>
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)
        ) : (
          <div className="col-span-full text-center text-muted-foreground">
            No se encontraron productos que coincidan con los filtros.
          </div>
        )}
      </section>
      </div>
    </div>
  )
}
