"use client"

import Link from "next/link"
import { ShoppingCart, Package2, User, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCartStore } from "@/lib/store"
import { useAuthStore } from "@/lib/auth-store"
import { AuthDialog } from "./auth-dialog"
import { useState } from "react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function MainNav() {
  const { items } = useCartStore()
  const { user, isAuthenticated, logout } = useAuthStore()
  const [showAuthDialog, setShowAuthDialog] = useState(false)
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <Link href="/" className="flex items-center gap-2 font-semibold">
        <Package2 className="h-6 w-6" />
        <span className="sr-only">Acme Store</span>
        <span className="hidden sm:inline">Acme Store</span>
      </Link>
      <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
        <Link href="/" className="text-foreground transition-colors hover:text-foreground">
          Catálogo
        </Link>
        <Link href="/cart" className="text-muted-foreground transition-colors hover:text-foreground">
          Carrito
        </Link>
      </nav>
      <div className="relative ml-auto flex-1 md:grow-0">{/* Search bar can go here later */}</div>
      
      {/* Auth Section */}
      {isAuthenticated ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <User className="h-5 w-5" />
              <span className="sr-only">Menú de usuario</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>¡Hola, {user?.name}!</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout}>
              <LogOut className="mr-2 h-4 w-4" />
              Cerrar Sesión
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <Button variant="outline" onClick={() => setShowAuthDialog(true)}>
          <User className="mr-2 h-4 w-4" />
          Iniciar Sesión
        </Button>
      )}

      <Button variant="outline" size="icon" className="relative bg-transparent" asChild>
        <Link href="/cart">
          <ShoppingCart className="h-5 w-5" />
          {totalItems > 0 && (
            <Badge className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full p-0 text-xs">
              {totalItems}
            </Badge>
          )}
          <span className="sr-only">Carrito de compras</span>
        </Link>
      </Button>

      <AuthDialog 
        open={showAuthDialog} 
        onOpenChange={setShowAuthDialog}
      />
    </header>
  )
}
