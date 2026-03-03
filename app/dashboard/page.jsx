'use client'

import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function Dashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/")
    }
  }, [status, router])

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-100">
        <p className="text-zinc-500">Verificando sesión...</p>
      </div>
    )
  }

  if (!session) return null

  return (
    <div className="min-h-screen bg-zinc-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-lg">

        <h1 className="text-2xl font-semibold text-zinc-800 mb-4">
          Dashboard
        </h1>

        <p className="text-zinc-600 mb-2">
          Bienvenido {session.user?.email}
        </p>

        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="w-full rounded-lg bg-red-500 py-2.5 text-white font-medium hover:bg-red-600 transition"
        >
          Cerrar sesión
        </button>

      </div>
    </div>
  )
}
