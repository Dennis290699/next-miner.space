"use client"

import { useGameStore } from "@/lib/game-store"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { motion } from "framer-motion"
import { Rocket, Lock, CheckCircle } from "lucide-react"

export function PlanetsPanel() {
  const { planets, stats, unlockPlanet, getCurrentPlanet } = useGameStore()
  const currentPlanet = getCurrentPlanet()

  const handlePlanetSelect = (planetId: string) => {
    const planet = planets.find((p) => p.id === planetId)
    if (!planet) return

    if (planet.unlocked) {
      // Change current planet
      useGameStore.setState((state) => ({
        stats: {
          ...state.stats,
          currentPlanet: planetId,
        },
      }))
    } else if (stats.totalMinerals >= planet.unlockCost) {
      // Unlock planet
      unlockPlanet(planetId)
    }
  }

  const getPlanetProgress = (planet: any) => {
    if (planet.unlocked) return 100
    return Math.min((stats.totalMinerals / planet.unlockCost) * 100, 100)
  }

  const canUnlock = (planet: any) => {
    return !planet.unlocked && stats.totalMinerals >= planet.unlockCost
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Rocket className="w-5 h-5 text-blue-400" />
        <h3 className="text-lg font-bold text-blue-400">Exploración Planetaria</h3>
      </div>

      <div className="space-y-3">
        {planets.map((planet, index) => {
          const progress = getPlanetProgress(planet)
          const isUnlocked = planet.unlocked
          const isCurrent = currentPlanet.id === planet.id
          const canUnlockNow = canUnlock(planet)

          return (
            <motion.div
              key={planet.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card
                className={`p-4 transition-all duration-200 cursor-pointer ${
                  isCurrent
                    ? "bg-blue-900/50 border-blue-400/70 ring-2 ring-blue-400/30"
                    : isUnlocked
                      ? "bg-black/40 border-green-500/50 hover:border-green-400/70"
                      : canUnlockNow
                        ? "bg-yellow-900/30 border-yellow-500/50 hover:border-yellow-400/70"
                        : "bg-black/20 border-gray-600/30"
                }`}
                onClick={() => handlePlanetSelect(planet.id)}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{planet.emoji}</div>
                    <div>
                      <h4 className="font-semibold text-sm flex items-center gap-2">
                        {planet.name}
                        {isCurrent && (
                          <Badge variant="secondary" className="text-xs bg-blue-600/20 text-blue-400">
                            Actual
                          </Badge>
                        )}
                        {isUnlocked && !isCurrent && <CheckCircle className="w-4 h-4 text-green-400" />}
                      </h4>
                      <p className="text-xs text-gray-400">Multiplicador: x{planet.multiplier}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    {isUnlocked ? (
                      <Badge variant="secondary" className="bg-green-600/20 text-green-400">
                        Desbloqueado
                      </Badge>
                    ) : canUnlockNow ? (
                      <Button size="sm" className="bg-yellow-600 hover:bg-yellow-500 text-xs">
                        ¡Desbloquear!
                      </Button>
                    ) : (
                      <div className="flex items-center gap-1 text-gray-400">
                        <Lock className="w-3 h-3" />
                        <span className="text-xs">Bloqueado</span>
                      </div>
                    )}
                  </div>
                </div>

                {!isUnlocked && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-400">Progreso: {planet.unlockCost.toLocaleString()} minerales</span>
                      <span className="text-gray-300">{Math.floor(progress)}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                )}

                {isUnlocked && (
                  <div className="mt-2 p-2 bg-black/30 rounded text-xs">
                    <p className="text-green-300">✨ Bonus activo: Todos los minerales x{planet.multiplier}</p>
                  </div>
                )}
              </Card>
            </motion.div>
          )
        })}
      </div>

      <Card className="p-3 bg-black/20 border-gray-600/30">
        <div className="text-center">
          <h4 className="text-sm font-semibold text-gray-300 mb-2">💡 Consejo</h4>
          <p className="text-xs text-gray-400">
            Cada planeta desbloqueado multiplica tus ganancias. ¡Explora el universo para maximizar tu minería!
          </p>
        </div>
      </Card>
    </div>
  )
}
