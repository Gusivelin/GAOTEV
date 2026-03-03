'use client'

import { signIn } from 'next-auth/react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Mail, Lock } from 'lucide-react'
import Image from 'next/image'

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

const handleSubmit = async (e) => {
  e.preventDefault()
  setError("")

  const result = await signIn("credentials", {
    email,
    password,
    redirect: false,
  })

  if (result?.ok) {
    router.push("/dashboard")
  } else {
    setError("Credenciales incorrectas")
  }
}

  return (
    <div className="relative min-h-screen flex items-center justify-center">

      {/* Imagen de fondo */}
      <Image
        src="/images/login/Fondo.jpg"
        alt="Fondo login"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay oscuro + blur */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

<div
  className="w-full max-w-md rounded-2xl p-8 shadow-xl backdrop-blur-lg"
  style={{
    backgroundColor: "rgba(179, 174, 174, 0.55)", // ← controla aquí el desvanecido
    border: "1px solid rgba(255, 255, 255, 0.35)",
  }}
>

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold text-zinc-800">
            Sistema de Gestión
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Acceso al sistema
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1">
              Correo electrónico
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400" />
              <input
                type="email"
                placeholder="admin@demo.com"
                className="w-full rounded-lg border border-zinc-300 bg-white py-2 pl-10 pr-3 text-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1">
              Contraseña
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full rounded-lg border border-zinc-300 bg-white py-2 pl-10 pr-3 text-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="text-center text-sm text-red-500">
              {error}
            </p>
          )}

          {/* Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-zinc-800 py-2.5 text-white font-medium hover:bg-zinc-700 transition"
          >
            Iniciar sesión
          </button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-zinc-400">
          © 2026 Sistema de Gestión
        </p>
      </div>
    </div>
  )
}
