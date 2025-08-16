"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface Particle {
  id: number
  x: number
  y: number
  emoji: string
  velocity: { x: number; y: number }
  rotation: number
  scale: number
}

interface EnhancedParticlesProps {
  particles: Array<{ id: number; x: number; y: number }>
  onParticleComplete: (id: number) => void
}

export function EnhancedParticles({ particles, onParticleComplete }: EnhancedParticlesProps) {
  const [enhancedParticles, setEnhancedParticles] = useState<Particle[]>([])

  useEffect(() => {
    const newEnhanced = particles.map((particle) => ({
      ...particle,
      emoji: Math.random() > 0.7 ? "✨" : "💎",
      velocity: {
        x: (Math.random() - 0.5) * 100,
        y: -Math.random() * 150 - 50,
      },
      rotation: Math.random() * 360,
      scale: Math.random() * 0.5 + 0.8,
    }))

    setEnhancedParticles(newEnhanced)
  }, [particles])

  return (
    <>
      {enhancedParticles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{
            x: particle.x - 128,
            y: particle.y - 128,
            opacity: 1,
            scale: particle.scale,
            rotate: particle.rotation,
          }}
          animate={{
            x: particle.x - 128 + particle.velocity.x,
            y: particle.y - 128 + particle.velocity.y,
            opacity: 0,
            scale: particle.scale * 1.5,
            rotate: particle.rotation + 180,
          }}
          transition={{
            duration: 1.2,
            ease: "easeOut",
          }}
          onAnimationComplete={() => onParticleComplete(particle.id)}
          className="absolute pointer-events-none text-2xl"
          style={{
            filter: "drop-shadow(0 0 8px rgba(255, 215, 0, 0.8))",
          }}
        >
          {particle.emoji}
        </motion.div>
      ))}
    </>
  )
}
