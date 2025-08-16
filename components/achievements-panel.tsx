"use client"

import { useGameStore } from "@/lib/game-store"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy } from "lucide-react"
import { motion } from "framer-motion"

export function AchievementsPanel() {
  const { achievements, stats } = useGameStore()

  const getAchievementProgress = (achievement: any) => {
    let currentValue = 0
    switch (achievement.type) {
      case "clicks":
        currentValue = stats.totalClicks
        break
      case "minerals":
        currentValue = stats.totalMinerals
        break
      case "upgrades":
        currentValue = stats.upgradesPurchased
        break
    }
    return Math.min((currentValue / achievement.requirement) * 100, 100)
  }

  const getAchievementIcon = (type: string) => {
    switch (type) {
      case "clicks":
        return "👆"
      case "minerals":
        return "💎"
      case "upgrades":
        return "⚡"
      default:
        return "🏆"
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Trophy className="w-5 h-5 text-yellow-400" />
        <h3 className="text-lg font-bold text-yellow-400">Logros</h3>
      </div>

      <div className="space-y-3">
        {achievements.map((achievement) => {
          const progress = getAchievementProgress(achievement)
          const isUnlocked = achievement.unlocked

          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card
                className={`p-3 transition-all duration-200 ${
                  isUnlocked ? "bg-yellow-900/30 border-yellow-500/50" : "bg-black/20 border-gray-600/30"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="text-2xl">{isUnlocked ? "🏆" : getAchievementIcon(achievement.type)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className={`font-semibold text-sm ${isUnlocked ? "text-yellow-400" : "text-gray-300"}`}>
                        {achievement.name}
                      </h4>
                      {isUnlocked && (
                        <Badge variant="secondary" className="text-xs bg-yellow-600/20 text-yellow-400">
                          ¡Desbloqueado!
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 mb-2">{achievement.description}</p>

                    {!isUnlocked && (
                      <div className="space-y-1">
                        <Progress value={progress} className="h-2" />
                        <p className="text-xs text-gray-500">{Math.floor(progress)}% completado</p>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
