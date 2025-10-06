"use client"
import { JwtPayload } from "@/feats/auth/jwt-payload"
import { createContext, ReactNode, useContext, useState } from "react"

interface AuthContext {
  user: JwtPayload | null
  isLoading: boolean
}

const authContext = createContext<AuthContext | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<JwtPayload | null>({
    email: "une@example.com",
    name: "Une",
    userId: 1,
  })
  const [isLoading, setIsLoading] = useState<boolean>(true)

  return (
    <authContext.Provider value={{ user, isLoading }}>
      {children}
    </authContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(authContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
