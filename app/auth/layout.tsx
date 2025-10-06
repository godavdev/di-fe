import { ReactNode } from "react"
import { Protected } from "../components/protected"

const AuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <Protected
      onUnauthenticatedRedirectTo="/dashboard"
      invert
    >
      <div className="h-screen w-full flex flex-col gap-8 items-center ">
        <h1 className="text-primary text-4xl">Autenticación</h1>
        {children}
      </div>
    </Protected>
  )
}

export default AuthLayout
