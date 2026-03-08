'use client'

import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import api from '@/services/api'

/**
 * Página de Dashboard (placeholder)
 * 
 * Página protegida que solo es accesible para usuarios autenticados.
 * Muestra información del usuario y permite hacer logout.
 */
export default function DashboardPage() {
  const { user, logout } = useAuthStore()
  const router = useRouter()

  /**
   * Maneja el logout del usuario
   * Llama al endpoint de logout y limpia el estado local
   */
  const handleLogout = async () => {
    try {
      await api.post('/api/auth/logout')
    } catch (error) {
      // Ignorar errores de logout - limpiar estado de todas formas
      console.error('Error al hacer logout:', error)
    } finally {
      logout()
      router.push('/')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-lg bg-white p-8 shadow">
          <h1 className="mb-4 text-3xl font-bold text-gray-900">
            Dashboard de VoxIA
          </h1>
          
          {user && (
            <div className="mb-6 space-y-2">
              <p className="text-lg text-gray-700">
                Bienvenido, <span className="font-semibold">{user.displayName}</span>
              </p>
              <p className="text-sm text-gray-600">
                Usuario: {user.username}
              </p>
              <p className="text-sm text-gray-600">
                ID: {user.id}
              </p>
            </div>
          )}

          <div className="border-t pt-6">
            <p className="mb-4 text-gray-600">
              Esta es una página placeholder del dashboard. La funcionalidad completa se implementará en futuras iteraciones.
            </p>
            
            <Button onClick={handleLogout} variant="outline">
              Cerrar sesión
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
