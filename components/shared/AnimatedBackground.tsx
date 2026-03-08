'use client'

import { motion } from 'framer-motion'

/**
 * Componente AnimatedBackground
 * 
 * Fondo animado con gradient shift sutil para la pantalla de login.
 * Usa Framer Motion para animaciones suaves.
 */
export function AnimatedBackground() {
  return (
    <motion.div
      className="fixed inset-0 -z-10 bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-50"
      animate={{
        backgroundPosition: ['0% 0%', '100% 100%'],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        repeatType: 'reverse',
        ease: 'linear'
      }}
      style={{
        backgroundSize: '200% 200%'
      }}
    />
  )
}
