"use client"

import { useGameStore } from "@/lib/game-store"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "framer-motion"
import { Trophy, X } from "lucide-react"
import { useEffect, useState } from "react"

interface Notification {
  id: string
  achievement: any
  timestamp: number
}

export function AchievementNotifications() {
  const { achievements } = useGameStore()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [previousAchievements, setPreviousAchievements] = useState<any[]>([])

  useEffect(() => {
    // Check for newly unlocked achievements
    const newlyUnlocked = achievements.filter(
      (achievement) =>
        achievement.unlocked && !previousAchievements.find((prev) => prev.id === achievement.id && prev.unlocked),
    )

    if (newlyUnlocked.length > 0 && previousAchievements.length > 0) {
      newlyUnlocked.forEach((achievement) => {
        const notification: Notification = {
          id: `${achievement.id}-${Date.now()}`,
          achievement,
          timestamp: Date.now(),
        }

        setNotifications((prev) => [...prev, notification])

        // Auto-remove after 5 seconds
        setTimeout(() => {
          setNotifications((prev) => prev.filter((n) => n.id !== notification.id))
        }, 5000)
      })
    }

    setPreviousAchievements(achievements)
  }, [achievements, previousAchievements])

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      <AnimatePresence>
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 300, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 300, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <Card className="p-4 bg-yellow-900/90 border-yellow-500/70 backdrop-blur-sm shadow-2xl max-w-sm">
              <div className="flex items-start gap-3">
                <div className="text-2xl">🏆</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Trophy className="w-4 h-4 text-yellow-400" />
                    <Badge variant="secondary" className="bg-yellow-600/20 text-yellow-400 text-xs">
                      ¡Logro Desbloqueado!
                    </Badge>
                  </div>
                  <h4 className="font-semibold text-yellow-100 text-sm">{notification.achievement.name}</h4>
                  <p className="text-xs text-yellow-200/80">{notification.achievement.description}</p>
                </div>
                <button
                  onClick={() => removeNotification(notification.id)}
                  className="text-yellow-400/60 hover:text-yellow-400 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
