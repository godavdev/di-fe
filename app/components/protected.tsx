"use client"
import { ReactNode } from "react"
import { useAuth } from "../context/auth-context"
import { Loader, OctagonAlert } from "lucide-react"
import { redirect } from "next/navigation"

interface ProtectedProps {
  children: ReactNode
  onUnauthenticatedRedirectTo?: string
  invert?: boolean
}

export const Protected = ({
  children,
  invert = false,
  onUnauthenticatedRedirectTo,
}: ProtectedProps) => {
  const { isLoading, user } = useAuth()
  const authenticated = user !== null && isLoading === false
  if (isLoading)
    return (
      <div className="w-full h-screen flex justify-center items-center text-primary">
        <Loader className="size-[4vw] animate-spin" />
      </div>
    )
  // Not authenticated
  if (invert ? authenticated : !authenticated) {
    if (onUnauthenticatedRedirectTo) {
      redirect(onUnauthenticatedRedirectTo)
    }
    return (
      <div className="w-full h-screen flex justify-center items-center text-destructive">
        <OctagonAlert className="size-[4vw] " />
        <p className="text-2xl">Error de autenticación</p>
      </div>
    )
  }

  return <>{children}</>
}
