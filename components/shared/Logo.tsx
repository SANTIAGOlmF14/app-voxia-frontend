import { Mic } from 'lucide-react'

/**
 * Componente Logo de VoxIA
 * 
 * Muestra el logo de la aplicación con:
 * - Ícono de micrófono en círculo azul
 * - Título "VoxIA"
 * - Tagline descriptivo
 */
export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="rounded-full bg-blue-600 p-2">
        <Mic className="h-6 w-6 text-white" />
      </div>
      <div>
        <h1 className="text-2xl font-bold text-gray-900">VoxIA</h1>
        <p className="text-sm text-gray-600">Transcripción inteligente de reuniones</p>
      </div>
    </div>
  )
}
