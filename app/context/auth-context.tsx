"use client"
import { authService } from "@/feats/auth/auth-service"
import { JwtPayload } from "@/feats/auth/jwt-payload"
import { createContext, ReactNode, useContext, useState } from "react"
import useSWR from "swr"

interface AuthContext {
  user: JwtPayload | null
  isLoading: boolean
  isError: boolean
}

const authContext = createContext<AuthContext | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { data, error, isLoading } = useSWR("profile", authService.getProfile, {
    refreshInterval: 10000,
  })
  const user = (data?.ok ? data.profile : null) ?? null
  const isError = !!error
  return (
    <authContext.Provider value={{ user, isLoading, isError }}>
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
