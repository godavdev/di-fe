"use client"
import { Button } from "@/components/ui/button"
import { authService } from "@/feats/auth/auth-service"
import { ReactNode } from "react"

const AuthLayout = ({ children }: { children: ReactNode }) => {
  const onClick = async () => {
    console.log("Click en el botón")
    const { profile } = await authService.getProfile()
    alert(JSON.stringify(profile))
  }

  return (
    <div className="h-screen w-full flex flex-col gap-8 items-center ">
      <h1 className="text-primary text-4xl">Autenticación</h1>
      {children}
      <div>
        <Button onClick={onClick}>Obtener perfil</Button>
      </div>
    </div>
  )
}

export default AuthLayout
