"use client"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { authService } from "@/feats/auth/auth-service"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { useForm } from "react-hook-form"
import z from "zod"

const signUpSchema = z.object({
  name: z
    .string()
    .min(3, { error: "El nombre debe tener al menos 3 caracteres" }),
  email: z.email({ error: "El email no es válido" }),
  password: z
    .string()
    .min(6, { error: "La contraseña debe tener al menos 6 caracteres" }),
})

const SignupForm = () => {
  const form = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  })

  const onSubmit = form.handleSubmit(async (data) => {
    const res = await authService.signup(data)
    if (!res.ok) {
      alert("Error al registrarse")
      return
    }
    form.reset()
    alert("Usuario registrado con éxito")
  })

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-4 w-full"
    >
      <Form {...form}>
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre del usuario</FormLabel>
              <FormControl>
                <Input
                  placeholder="Nombre del usuario"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  placeholder="Email del usuario"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contraseña</FormLabel>
              <FormControl>
                <Input
                  placeholder="Contraseña"
                  type="password"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </Form>
      <Button type="submit">Registrarse</Button>
      <Button
        variant="link"
        asChild
      >
        <Link href="/auth/signin">Iniciar sesión</Link>
      </Button>
    </form>
  )
}

export default SignupForm
