import { Mic } from 'lucide-react'

/**
 * Componente Logo de VoxIA
 *
 * Muestra el logo de la aplicación con:
 * - Ícono de micrófono en cuadrado redondeado azul
 * - Título "VoxIA"
 * - Tagline descriptivo
 * Layout centrado vertical para uso dentro de tarjeta.
 */
export function Logo() {
  return (
    <div className="flex flex-col items-center gap-3 mb-6">
      <div className="rounded-2xl bg-blue-600 p-3">
        <Mic className="h-8 w-8 text-white" />
      </div>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">VoxIA</h1>
        <p className="text-sm text-gray-500">Transcripción inteligente de reuniones</p>
      </div>
    </div>
  )
}
