"use client"

import { useState } from "react"
import { useAuthStore } from "@/lib/auth-store"
import { AuthDialog } from "./auth-dialog"

interface AuthGuardProps {
  children: React.ReactNode
  fallback?: React.ReactNode
}

export function AuthGuard({ children, fallback }: AuthGuardProps) {
  const [showAuthDialog, setShowAuthDialog] = useState(false)
  const { isAuthenticated } = useAuthStore()

  if (!isAuthenticated) {
    return (
      <>
        <div onClick={() => setShowAuthDialog(true)}>
          {fallback || children}
        </div>
        <AuthDialog 
          open={showAuthDialog} 
          onOpenChange={setShowAuthDialog}
        />
      </>
    )
  }

  return <>{children}</>
}