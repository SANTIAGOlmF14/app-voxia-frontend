import { LoginForm } from '@/components/shared/LoginForm'
import { Logo } from '@/components/shared/Logo'
import { AnimatedBackground } from '@/components/shared/AnimatedBackground'

/**
 * Página de Login (Home)
 * 
 * Punto de entrada de la aplicación VoxIA.
 * Renderiza el formulario de autenticación con el logo y fondo animado.
 */
export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <AnimatedBackground />
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Logo />
        </div>
        <LoginForm />
      </div>
    </main>
  )
}
