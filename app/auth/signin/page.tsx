import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import React from "react"
import SigninForm from "./components/signin-form"

const SignInPage = () => {
  return (
    <div className="flex-1 flex w-full h-full items-center justify-center flex-col">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Iniciar sesión</CardTitle>
          <CardDescription>Accede a tu cuenta</CardDescription>
        </CardHeader>
        <CardContent>
          <SigninForm />
        </CardContent>
      </Card>
    </div>
  )
}

export default SignInPage
