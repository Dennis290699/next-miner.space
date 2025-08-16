"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Pickaxe } from "lucide-react"
import { useState } from "react"

interface EnhancedMiningButtonProps {
  onClick: (event: React.MouseEvent) => void
  mineralsPerClick: number
  planetMultiplier: number
}

export function EnhancedMiningButton({ onClick, mineralsPerClick, planetMultiplier }: EnhancedMiningButtonProps) {
  const [isPressed, setIsPressed] = useState(false)
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([])

  const handleClick = (event: React.MouseEvent) => {
    setIsPressed(true)
    onClick(event)

    // Create ripple effect
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    const newRipple = {
      id: Date.now() + Math.random(),
      x,
      y,
    }

    setRipples((prev) => [...prev, newRipple])

    // Remove ripple after animation
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id))
    }, 600)

    // Reset pressed state
    setTimeout(() => setIsPressed(false), 150)
  }

  return (
    <div className="relative">
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: isPressed ? "0 0 50px rgba(255, 165, 0, 0.8)" : "0 20px 60px rgba(255, 165, 0, 0.3)",
        }}
        className="relative"
      >
        <Button
          onClick={handleClick}
          size="lg"
          className="w-64 h-64 rounded-full text-6xl bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 hover:from-yellow-300 hover:via-orange-400 hover:to-red-400 border-4 border-yellow-300 shadow-2xl relative overflow-hidden"
        >
          <motion.div
            animate={{
              rotate: isPressed ? [0, -10, 10, 0] : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            <Pickaxe className="w-24 h-24" />
          </motion.div>

          {/* Ripple effects */}
          {ripples.map((ripple) => (
            <motion.div
              key={ripple.id}
              className="absolute border-2 border-white/50 rounded-full pointer-events-none"
              style={{
                left: ripple.x - 10,
                top: ripple.y - 10,
                width: 20,
                height: 20,
              }}
              animate={{
                width: 200,
                height: 200,
                left: ripple.x - 100,
                top: ripple.y - 100,
                opacity: [0.8, 0],
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          ))}

          {/* Pulsing glow effect */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-400/20 via-orange-500/20 to-red-500/20"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        </Button>
      </motion.div>

      {/* Floating damage numbers */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          key={`damage-${Date.now()}`}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          animate={{
            y: [-20, -80],
            opacity: [0, 1, 0],
            scale: [0.8, 1.2, 1],
          }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="text-2xl font-bold text-yellow-300 drop-shadow-lg">
            +{Math.floor(mineralsPerClick * planetMultiplier)}
          </span>
        </motion.div>
      </div>
    </div>
  )
}
