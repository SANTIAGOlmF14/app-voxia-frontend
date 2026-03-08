# CU-01 — Login / Autenticación del Usuario
### VoxIA · Especificación Frontend para Agente de Codificación

---

## 1. Contexto del Proyecto

**VoxIA** es un sistema de transcripción inteligente de reuniones basado en IA (Whisper + FLAN-T5).  
Esta pantalla es el **punto de entrada** al sistema. El usuario ingresa sus credenciales (usuario y contraseña) para autenticarse. El backend valida las credenciales contra usuarios precargados y retorna un **JWT access token + refresh token**.

> **Referencia visual base:** diseño minimalista light mode con fondo azul muy suave (`#EFF6FF`), card blanca centrada con sombra suave, logo con ícono de micrófono en azul, tipografía limpia oscura. El agente debe tomar este estilo como punto de partida y **elevarlo** con los detalles especificados en este documento.

> **Importante:** No existe flujo de registro ni recuperación de contraseña en esta versión. Los usuarios son gestionados directamente en el backend por el administrador del sistema.

---

## 2. Especificaciones Técnicas

| Ítem | Detalle |
|---|---|
| Framework | **Next.js 14+** con App Router |
| UI | **React 18+** con TypeScript estricto |
| Estilos | **Tailwind CSS 3.4+** — utility-first, sin CSS externo salvo variables globales |
| Componentes base | **shadcn/ui** (Button, Input, Form) |
| Animaciones | **Framer Motion 11+** — entrada de elementos, hover, transición de salida |
| Iconos | **Lucide React** — `Mic`, `ArrowRight`, `User`, `Lock`, `Eye`, `EyeOff` |
| Formularios | **React Hook Form + Zod** — validación tipada en tiempo real |
| Estado global | **Zustand** — `authStore` con tokens y datos del usuario |
| HTTP | **Axios** — cliente base con interceptores para JWT |
| Notificaciones | **Sonner** — toasts de error/advertencia |
| Fuentes | **Google Fonts:** `Sora` (títulos) + `DM Sans` (cuerpo) |

---

## 3. Estrategia de Autenticación JWT

### Flujo completo

```
1. Usuario ingresa username + password
2. POST /api/auth/login  →  { access_token, refresh_token, user }
3. access_token   →  memoria (Zustand, NO localStorage por seguridad XSS)
4. refresh_token  →  httpOnly cookie (el backend lo setea automáticamente)
5. Todas las requests incluyen: Authorization: Bearer <access_token>
6. Cuando access_token expira (401) → interceptor Axios hace automáticamente:
   POST /api/auth/refresh  →  nuevo access_token
7. Si refresh_token también expiró → logout automático → redirect a /
```

### Tokens

| Token | Almacenamiento | Duración sugerida | Notas |
|---|---|---|---|
| `access_token` | Zustand (memoria RAM) | 15 minutos | Nunca en localStorage |
| `refresh_token` | httpOnly Cookie | 7 días | El backend lo gestiona |

### Interceptor Axios para refresh automático

```typescript
// services/api.ts
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true
      try {
        const { data } = await api.post('/api/auth/refresh')
        useAuthStore.getState().setAccessToken(data.access_token)
        original.headers['Authorization'] = `Bearer ${data.access_token}`
        return api(original)
      } catch {
        useAuthStore.getState().logout()
        window.location.href = '/'
      }
    }
    return Promise.reject(error)
  }
)
```

---

## 4. Ruta y Archivos

```
Ruta:           /   →   app/page.tsx

Archivos a crear:
├── app/page.tsx                              # Página CU-01 (Login)
├── app/layout.tsx                            # Layout global con fuentes y providers
├── middleware.ts                             # Protección de rutas (Next.js middleware)
├── components/shared/Logo.tsx               # Logo VoxIA reutilizable
├── components/shared/AnimatedBackground.tsx # Fondo animado
├── components/shared/LoginForm.tsx          # Formulario de login
├── stores/authStore.ts                      # Zustand store de autenticación
└── services/api.ts                          # Cliente Axios con interceptores JWT
```

### Middleware de protección de rutas

```typescript
// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PROTECTED_ROUTES = ['/dashboard', '/session', '/history']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const hasRefreshToken = request.cookies.has('refresh_token')

  if (PROTECTED_ROUTES.some(r => pathname.startsWith(r)) && !hasRefreshToken) {
    return NextResponse.redirect(new URL('/', request.url))
  }
  if (pathname === '/' && hasRefreshToken) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }
  return NextResponse.next()
}
```

---

## 5. Diseño Visual Detallado

### 5.1 Fondo (Background)

- Color base: `#EFF6FF` (blue-50) — igual que la referencia visual
- Gradiente mesh sutil en esquinas:
  - Superior izquierda: mancha difusa `#BFDBFE` (blue-200) con `opacity-40`
  - Inferior derecha: mancha difusa `#DDD6FE` (violet-200) con `opacity-30`
- Grid de puntos muy sutil con `opacity-[0.03]`
- Mantener tono claro y limpio — no usar dark mode en esta pantalla

### 5.2 Card de Login

```
Posición:       Centrada vertical y horizontalmente
                min-h-screen flex items-center justify-center
Ancho:          max-w-md (448px) desktop / 90vw mobile
Padding:        p-10 desktop / p-6 mobile
Fondo:          bg-white
Border radius:  rounded-3xl
Sombra:         shadow-xl shadow-blue-100/60
Borde:          border border-blue-100/80
Animación:      fadeUp + scale 0.96→1 al montar
                (Framer Motion, duration 0.5s, ease easeOut)
```

### 5.3 Logo VoxIA

```
[Ícono container]
  Fondo:          degradado from-blue-500 to-violet-500
  Forma:          rounded-2xl
  Tamaño:         w-16 h-16
  Sombra:         shadow-lg shadow-blue-400/40
  Animación:      pulse suave en sombra (keyframe 2s infinite)

[Ícono]           Lucide <Mic /> color white, tamaño 28px

[Texto "VoxIA"]   Sora 800, text-2xl, color slate-900
                  Animación: fadeIn delay 200ms

[Tagline]         "Transcripción inteligente de reuniones"
                  DM Sans 400, text-sm, color slate-500
                  Animación: fadeIn delay 400ms
```

### 5.4 Formulario de Login

**Título del formulario:**
```
Texto:          "Bienvenido de nuevo"
Fuente:         Sora 700, text-lg, color slate-800, text-center
Margen:         mb-6
Animación:      fadeIn delay 300ms
```

**Campo Usuario:**
```
Label:          "Usuario"
                DM Sans 500, text-sm, color slate-700, mb-1.5
Input:
  Placeholder:  "tu.usuario"
  Ícono izq:    Lucide <User /> color slate-400, 16px
  Fondo:        bg-slate-50
  Borde:        border border-slate-200, rounded-xl
  Focus:        ring-2 ring-blue-400/50, border-blue-400, bg-white
  Padding:      py-3, pl-10 (espacio ícono izq), pr-4
  Tipo:         text, autoComplete="username"
  Error:        border-red-400, ring-red-200/50, bg-red-50/30
```

**Campo Contraseña:**
```
Label:          "Contraseña"
                DM Sans 500, text-sm, color slate-700, mb-1.5
Input:
  Placeholder:  "••••••••"
  Ícono izq:    Lucide <Lock /> color slate-400, 16px
  Ícono der:    Botón toggle <Eye> / <EyeOff>
                color slate-400, hover slate-600, tamaño 16px
                aria-label: "Mostrar contraseña" / "Ocultar contraseña"
  Fondo:        bg-slate-50
  Borde:        border border-slate-200, rounded-xl
  Focus:        ring-2 ring-blue-400/50, border-blue-400, bg-white
  Padding:      py-3, pl-10 (ícono izq), pr-10 (ícono der)
  Tipo:         password / text (según toggle)
  autoComplete: "current-password"
  Error:        border-red-400, ring-red-200/50, bg-red-50/30
```

**Mensajes de error inline:**
```
Posición:       Debajo de cada campo, mt-1.5
Fuente:         DM Sans 400, text-xs, color red-500
Ícono:          Lucide <AlertCircle /> 12px inline antes del texto
Animación:      fadeIn + slideDown 150ms (Framer Motion)
ARIA:           role="alert", aria-live="polite"
```

**Botón principal — "Iniciar sesión":**
```
Estado válido:
  Texto:        "Iniciar sesión"
  Ícono der:    Lucide <ArrowRight /> 16px, translateX +4px en hover
  Fondo:        degradado from-blue-500 to-violet-500
  Sombra:       shadow-md shadow-blue-400/30
  Hover:        brightness-110, scale-[1.02]
  Active:       scale-[0.98]

Estado disabled:
  Fondo:        bg-slate-200
  Texto:        color slate-400
  Cursor:       not-allowed, sin hover effects

Estado loading:
  Texto:        "Verificando..."
  Ícono:        spinner animado SVG (reemplaza ArrowRight)
  Fondo:        degradado opacidad 80%, disabled true

Común:
  Ancho:        w-full
  Padding:      py-3.5
  Border radius: rounded-xl
  Fuente:       DM Sans 600, text-base, color white
  Transición:   all 150ms ease
```

**Nota informativa inferior:**
```
Texto:          "Acceso restringido. Contacta al administrador
                 si no tienes credenciales."
Fuente:         DM Sans 400, text-xs, color slate-400, text-center
Margen:         mt-5
```

---

## 6. Validación con Zod

```typescript
import { z } from 'zod'

export const loginSchema = z.object({
  username: z
    .string()
    .min(1, 'Ingresa tu usuario')
    .min(3, 'Mínimo 3 caracteres')
    .max(50, 'Máximo 50 caracteres')
    .regex(/^[a-zA-Z0-9._@-]+$/, 'Usuario inválido'),
  password: z
    .string()
    .min(1, 'Ingresa tu contraseña')
    .min(6, 'Mínimo 6 caracteres')
    .max(100, 'Contraseña muy larga'),
})

export type LoginFormData = z.infer<typeof loginSchema>
```

---

## 7. Flujo de Interacción

```
1.  Usuario llega a /
    → Si tiene refresh_token cookie válida → middleware redirige a /dashboard
    → Si no → muestra pantalla de login con animaciones de entrada

2.  Animaciones de entrada escalonadas:
    fondo (0ms) → card (100ms) → logo (200ms) → form (300ms)

3.  Campos vacíos → botón DISABLED

4.  Usuario completa ambos campos:
    → Validación Zod onBlur (no interrumpir mientras escribe)
    → Ambos campos válidos → botón se habilita con transición suave

5.  Submit (click botón o Enter en cualquier campo):
    → Validación final Zod sobre todos los campos
    → Si inválido → muestra errores inline
    → Si válido → botón entra en estado LOADING

6.  POST /api/auth/login { username, password }

7a. Respuesta 200 OK:
    → Guardar access_token en authStore (solo memoria Zustand)
    → Guardar user en authStore
    → refresh_token queda en httpOnly cookie (gestionado por browser)
    → Animación de salida (Framer Motion exit 300ms)
    → Redirect a /dashboard

7b. Respuesta 401 Unauthorized:
    → Toast Sonner rojo: "Usuario o contraseña incorrectos"
    → Botón vuelve a estado válido
    → Campo password se limpia, foco regresa a password

7c. Respuesta 429 Too Many Requests:
    → Toast Sonner rojo: "Demasiados intentos. Espera unos minutos."
    → Botón disabled por 60 segundos con countdown visible

7d. Respuesta 500 / timeout / sin conexión:
    → Toast Sonner amarillo: "Error del servidor. Intenta de nuevo."
    → Botón vuelve a estado válido
```

---

## 8. Estados del Componente

| Estado | Username | Password | Botón | Notas |
|---|---|---|---|---|
| `idle` | Vacío | Vacío | Disabled gris | Al montar |
| `filling` | Escribiendo | Escribiendo | Disabled gris | Validación onBlur |
| `invalid` | Error visible | Error visible | Disabled gris | Tras submit o blur con error |
| `valid` | OK | OK | Activo azul→violet | Ambos campos válidos |
| `loading` | Disabled | Disabled | Spinner | Durante POST |
| `success` | — | — | — | Exit animation + redirect |
| `error-credentials` | Normal | Limpio | Activo | 401 del backend |
| `error-rate-limit` | Disabled | Disabled | Countdown | 429 del backend |
| `error-server` | Normal | Normal | Activo | 500 o sin conexión |

---

## 9. Manejo de Errores

| Caso | Comportamiento UI |
|---|---|
| Username vacío (al blur o submit) | Error inline: `"Ingresa tu usuario"` |
| Username muy corto | Error inline: `"Mínimo 3 caracteres"` |
| Username con chars inválidos | Error inline: `"Usuario inválido"` |
| Password vacía (al blur o submit) | Error inline: `"Ingresa tu contraseña"` |
| Password muy corta | Error inline: `"Mínimo 6 caracteres"` |
| Credenciales incorrectas (401) | Toast rojo + password limpia + foco a password |
| Demasiados intentos (429) | Toast rojo + botón con countdown 60s |
| Error del servidor (500) | Toast amarillo: `"Error del servidor. Intenta de nuevo."` |
| Sin conexión / timeout | Toast amarillo: `"No pudimos conectar con el servidor."` |

---

## 10. Zustand Auth Store

```typescript
// stores/authStore.ts
import { create } from 'zustand'

interface User {
  id: string
  username: string
  name: string
}

interface AuthState {
  accessToken: string | null
  user: User | null
  isAuthenticated: boolean
  setAuth: (token: string, user: User) => void
  setAccessToken: (token: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  user: null,
  isAuthenticated: false,
  setAuth: (accessToken, user) =>
    set({ accessToken, user, isAuthenticated: true }),
  setAccessToken: (accessToken) =>
    set({ accessToken }),
  logout: () =>
    set({ accessToken: null, user: null, isAuthenticated: false }),
}))

// CRÍTICO: No usar persist() — el accessToken debe vivir
// SOLO en memoria por seguridad XSS
```

---

## 11. Endpoints del Backend

```typescript
// Login
POST /api/auth/login
Body:     { username: string, password: string }
Response: 200 → { access_token: string, user: { id, username, name } }
               + Set-Cookie: refresh_token=<token>; HttpOnly; Secure; SameSite=Strict
          401 → { detail: "Credenciales inválidas" }
          429 → { detail: "Demasiados intentos" }

// Refresh (llamado automáticamente por interceptor Axios)
POST /api/auth/refresh
Cookie:   refresh_token (automático del browser)
Response: 200 → { access_token: string }
          401 → (refresh expirado → logout automático)

// Logout
POST /api/auth/logout
Header:   Authorization: Bearer <access_token>
Response: 200 OK + Clear-Cookie: refresh_token
```

---

## 12. Responsive

| Breakpoint | Comportamiento |
|---|---|
| Mobile `< 640px` | Card: `w-[90vw]`, padding `p-6`, logo `w-14 h-14`, campos full width |
| Tablet `640px–1024px` | Card: `max-w-md`, padding `p-8` |
| Desktop `> 1024px` | Card: `max-w-md`, padding `p-10`. Manchas de gradiente más visibles en fondo |

---

## 13. Accesibilidad (WCAG 2.1 AA)

- `<main>` con `role="main"` como contenedor raíz
- `<form>` con `aria-label="Formulario de inicio de sesión"`
- Inputs con `aria-label` descriptivos y `aria-invalid` cuando hay error
- Mensajes de error con `aria-live="polite"` y `role="alert"`
- Toggle contraseña: `aria-label="Mostrar contraseña"` / `"Ocultar contraseña"`
- Botón submit con `aria-disabled="true"` cuando está deshabilitado
- Contraste mínimo 4.5:1 en todos los textos
- Teclado: `Tab` → username → `Tab` → password → `Tab` → toggle → `Tab` → submit → `Enter`
- Focus visible con ring azul en todos los elementos interactivos

---

## 14. Dependencias a Instalar

```bash
npm install framer-motion zustand sonner react-hook-form zod @hookform/resolvers axios lucide-react
npx shadcn-ui@latest init
npx shadcn-ui@latest add button input form
```

**Google Fonts en `app/layout.tsx`:**
```typescript
import { Sora, DM_Sans } from 'next/font/google'

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  weight: ['400', '600', '700', '800']
})
const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['400', '500', '600']
})
```

---

## 15. Notas para el Agente

- Respetar paleta light mode: fondo `blue-50`, card blanca, azul como color de acción
- Degradado del botón y logo: `from-blue-500 to-violet-500`
- Usar `Sora` para "VoxIA" y títulos, `DM Sans` para todo lo demás
- El `access_token` **NUNCA** en `localStorage` ni `sessionStorage` — solo Zustand (memoria)
- El `refresh_token` lo gestiona el backend como `httpOnly cookie` — el frontend no lo manipula
- El interceptor Axios maneja el refresh de forma completamente transparente al usuario
- Animaciones Framer Motion: rápidas y naturales (≤500ms)
- Al hacer redirect a `/dashboard`, aplicar `exit` animation con `AnimatePresence`
- El campo password se limpia automáticamente tras un error 401
- Validación `onBlur` — no interrumpir al usuario mientras escribe activamente
- No agregar flujo de registro ni recuperación de contraseña en esta versión
- El estado `error-rate-limit` debe mostrar un countdown regresivo visible en el botón (ej: "Espera 58s...")
