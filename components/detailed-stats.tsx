"use client"

import { useGameStore } from "@/lib/game-store"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { BarChart3, Clock, Zap, Target, TrendingUp, Award } from "lucide-react"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function DetailedStats() {
  const { stats, planets, upgrades, achievements, mineralsPerSecond, mineralsPerClick } = useGameStore()
  const [sessionTime, setSessionTime] = useState(0)
  const [sessionStart] = useState(Date.now())

  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime(Math.floor((Date.now() - sessionStart) / 1000))
    }, 1000)

    return () => clearInterval(interval)
  }, [sessionStart])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`
    } else {
      return `${secs}s`
    }
  }

  const unlockedPlanets = planets.filter((p) => p.unlocked).length
  const totalUpgradeLevels = upgrades.reduce((sum, upgrade) => sum + upgrade.level, 0)
  const unlockedAchievements = achievements.filter((a) => a.unlocked).length
  const averageMineralsPerClick = stats.totalClicks > 0 ? stats.totalMinerals / stats.totalClicks : 0
  const efficiencyScore = Math.floor((stats.totalMinerals / Math.max(stats.totalClicks, 1)) * 100)

  const statCards = [
    {
      title: "Tiempo de Sesión",
      value: formatTime(sessionTime),
      icon: <Clock className="w-5 h-5" />,
      color: "text-blue-400",
      bgColor: "border-blue-500/30",
    },
    {
      title: "Planetas Desbloqueados",
      value: `${unlockedPlanets}/${planets.length}`,
      icon: <Target className="w-5 h-5" />,
      color: "text-purple-400",
      bgColor: "border-purple-500/30",
    },
    {
      title: "Nivel Total de Mejoras",
      value: totalUpgradeLevels.toString(),
      icon: <TrendingUp className="w-5 h-5" />,
      color: "text-green-400",
      bgColor: "border-green-500/30",
    },
    {
      title: "Logros Desbloqueados",
      value: `${unlockedAchievements}/${achievements.length}`,
      icon: <Award className="w-5 h-5" />,
      color: "text-yellow-400",
      bgColor: "border-yellow-500/30",
    },
    {
      title: "Promedio por Click",
      value: averageMineralsPerClick.toFixed(1),
      icon: <BarChart3 className="w-5 h-5" />,
      color: "text-orange-400",
      bgColor: "border-orange-500/30",
    },
    {
      title: "Puntuación de Eficiencia",
      value: `${efficiencyScore}%`,
      icon: <Zap className="w-5 h-5" />,
      color: "text-cyan-400",
      bgColor: "border-cyan-500/30",
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="w-5 h-5 text-blue-400" />
        <h3 className="text-lg font-bold text-blue-400">Estadísticas Detalladas</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className={`p-4 bg-black/30 ${stat.bgColor} hover:bg-black/40 transition-all duration-200`}>
              <div className="flex items-center gap-3">
                <div className={stat.color}>{stat.icon}</div>
                <div className="flex-1">
                  <p className="text-xs text-gray-400">{stat.title}</p>
                  <p className={`text-lg font-bold ${stat.color}`}>{stat.value}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Production Stats */}
      <Card className="p-4 bg-black/30 border-gray-500/30">
        <h4 className="text-sm font-semibold text-gray-300 mb-3">📊 Producción Actual</h4>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Minerales por Click:</span>
            <span className="text-orange-400 font-semibold">{mineralsPerClick.toFixed(1)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Minerales por Segundo:</span>
            <span className="text-blue-400 font-semibold">{mineralsPerSecond.toFixed(1)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Producción por Minuto:</span>
            <span className="text-green-400 font-semibold">{(mineralsPerSecond * 60).toFixed(1)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Producción por Hora:</span>
            <span className="text-purple-400 font-semibold">{(mineralsPerSecond * 3600).toFixed(0)}</span>
          </div>
        </div>
      </Card>

      {/* Achievement Progress */}
      <Card className="p-4 bg-black/30 border-gray-500/30">
        <h4 className="text-sm font-semibold text-gray-300 mb-3">🏆 Progreso de Logros</h4>
        <div className="space-y-2">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-400">Completado:</span>
            <span className="text-yellow-400">{Math.floor((unlockedAchievements / achievements.length) * 100)}%</span>
          </div>
          <Progress value={(unlockedAchievements / achievements.length) * 100} className="h-2" />
          <p className="text-xs text-gray-500 text-center">
            {unlockedAchievements} de {achievements.length} logros desbloqueados
          </p>
        </div>
      </Card>
    </div>
  )
}
