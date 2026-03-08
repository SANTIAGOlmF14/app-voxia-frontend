import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/**
 * Middleware de protección de rutas
 * 
 * Funcionalidad:
 * - Redirige usuarios autenticados de / (login) a /dashboard
 * - Redirige usuarios no autenticados de /dashboard a / (login)
 * 
 * Autenticación:
 * - Verifica la presencia de refresh_token en cookies httpOnly
 * - El refresh_token es gestionado por el backend (seguro contra XSS)
 */
export function middleware(request: NextRequest) {
  const token = request.cookies.get('refresh_token')
  const isLoginPage = request.nextUrl.pathname === '/'
  const isProtectedRoute = request.nextUrl.pathname.startsWith('/dashboard')

  // Usuario autenticado intenta acceder al login → redirigir a dashboard
  if (token && isLoginPage) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // Usuario no autenticado intenta acceder a ruta protegida → redirigir a login
  if (!token && isProtectedRoute) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // Permitir acceso en otros casos
  return NextResponse.next()
}

/**
 * Configuración del matcher
 * 
 * Define qué rutas son procesadas por este middleware:
 * - / (página de login)
 * - /dashboard/* (todas las rutas protegidas)
 */
export const config = {
  matcher: ['/', '/dashboard/:path*']
}
