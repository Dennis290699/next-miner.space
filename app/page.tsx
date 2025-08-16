"use client"

import type React from "react"

import { useGameStore } from "@/lib/game-store"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { UpgradesShop } from "@/components/upgrades-shop"
import { AchievementsPanel } from "@/components/achievements-panel"
import { PlanetsPanel } from "@/components/planets-panel"
import { DetailedStats } from "@/components/detailed-stats"
import { AchievementNotifications } from "@/components/achievement-notifications"
import { SoundManagerComponent, soundManager } from "@/components/sound-manager"
import { BackgroundEffects } from "@/components/background-effects"
import { EnhancedMiningButton } from "@/components/enhanced-mining-button"
import { EnhancedParticles } from "@/components/enhanced-particles"
import { motion, AnimatePresence } from "framer-motion"
import { Pickaxe, Zap, Trophy, BarChart3, Volume2, VolumeX, Rocket, Star } from "lucide-react"
import { useState, useEffect } from "react"

export default function SpaceMinerGame() {
  const {
    minerals,
    mineralsPerSecond,
    mineralsPerClick,
    mine,
    getCurrentPlanet,
    getNextPlanet,
    getProgressToNextPlanet,
    stats,
    achievements,
    buyUpgrade,
  } = useGameStore()

  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([])
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [previousAchievements, setPreviousAchievements] = useState(0)
  const [previousUpgrades, setPreviousUpgrades] = useState(0)

  const currentPlanet = getCurrentPlanet()
  const nextPlanet = getNextPlanet()
  const progress = getProgressToNextPlanet()
  const unlockedAchievements = achievements.filter((a) => a.unlocked)

  // Sound effects
  useEffect(() => {
    if (!soundEnabled) return

    // Achievement sound
    if (unlockedAchievements.length > previousAchievements && previousAchievements > 0) {
      soundManager.playAchievementSound()
    }
    setPreviousAchievements(unlockedAchievements.length)

    // Upgrade sound
    if (stats.upgradesPurchased > previousUpgrades && previousUpgrades > 0) {
      soundManager.playUpgradeSound()
    }
    setPreviousUpgrades(stats.upgradesPurchased)
  }, [unlockedAchievements.length, stats.upgradesPurchased, soundEnabled, previousAchievements, previousUpgrades])

  const handleMine = (event: React.MouseEvent) => {
    mine()

    if (soundEnabled) {
      soundManager.playClickSound()
    }

    // Create particle animation
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    const newParticle = {
      id: Date.now() + Math.random(),
      x,
      y,
    }

    setParticles((prev) => [...prev, newParticle])
  }

  const handleParticleComplete = (id: number) => {
    setParticles((prev) => prev.filter((p) => p.id !== id))
  }

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled)
  }

  return (
    <div className="min-h-screen space-gradient text-foreground relative overflow-hidden">
      <SoundManagerComponent />
      <BackgroundEffects />
      <AchievementNotifications />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 relative z-10 max-w-7xl">
        <motion.header
          className="text-center mb-8 sm:mb-12 relative"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              <Rocket className="w-8 h-8 sm:w-12 sm:h-12 text-accent" />
            </motion.div>

            <motion.h1
              className="text-3xl sm:text-4xl lg:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              style={{ backgroundSize: "200% 200%" }}
            >
              Space Miner
            </motion.h1>

            <motion.div
              animate={{ rotate: [0, -360] }}
              transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              <Star className="w-8 h-8 sm:w-12 sm:h-12 text-secondary" />
            </motion.div>
          </div>

          <motion.p
            className="text-lg sm:text-xl text-muted-foreground mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Planeta actual: {currentPlanet.emoji} {currentPlanet.name}
          </motion.p>

          <Button
            onClick={toggleSound}
            size="sm"
            variant="outline"
            className="absolute top-0 right-0 sm:top-4 sm:right-4 bg-card/80 border-border hover:bg-accent hover:text-accent-foreground transition-all duration-300"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </Button>
        </motion.header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8">
          <div className="xl:col-span-7 space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card className="p-6 bg-card/90 border-border backdrop-blur-sm planet-card-glow">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                  <div className="flex-1">
                    <motion.h2
                      className="text-2xl sm:text-3xl font-bold text-primary mb-2"
                      animate={{
                        scale: minerals > 0 ? [1, 1.05, 1] : 1,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      💎 {Math.floor(minerals).toLocaleString()} Minerales
                    </motion.h2>
                    <p className="text-muted-foreground text-sm sm:text-base">
                      +{mineralsPerSecond.toFixed(1)}/seg | +{Math.floor(mineralsPerClick * currentPlanet.multiplier)}
                      /click
                    </p>
                  </div>
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  >
                    <Badge variant="secondary" className="text-lg px-4 py-2 bg-secondary text-secondary-foreground">
                      {currentPlanet.emoji} x{currentPlanet.multiplier}
                    </Badge>
                  </motion.div>
                </div>

                {nextPlanet && (
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground">
                        Progreso hacia {nextPlanet.emoji} {nextPlanet.name}
                      </span>
                      <span className="text-primary font-semibold">{Math.floor(progress)}%</span>
                    </div>
                    <Progress value={progress} className="h-3" />
                    <p className="text-xs text-muted-foreground">
                      Necesitas {nextPlanet.unlockCost.toLocaleString()} minerales totales
                    </p>
                  </div>
                )}
              </Card>
            </motion.div>

            <motion.div
              className="flex justify-center py-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
            >
              <div className="relative">
                <EnhancedMiningButton
                  onClick={handleMine}
                  mineralsPerClick={mineralsPerClick}
                  planetMultiplier={currentPlanet.multiplier}
                />
                <EnhancedParticles particles={particles} onParticleComplete={handleParticleComplete} />
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 lg:grid-cols-4 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              {[
                {
                  icon: <BarChart3 className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2" />,
                  label: "Total Minerales",
                  value: stats.totalMinerals.toLocaleString(),
                  colorClass: "text-chart-1",
                  borderClass: "border-chart-1/30",
                  bgClass: "bg-chart-1/10",
                },
                {
                  icon: <Pickaxe className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2" />,
                  label: "Total Clicks",
                  value: stats.totalClicks.toLocaleString(),
                  colorClass: "text-chart-2",
                  borderClass: "border-chart-2/30",
                  bgClass: "bg-chart-2/10",
                },
                {
                  icon: <Zap className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2" />,
                  label: "Mejoras",
                  value: stats.upgradesPurchased.toString(),
                  colorClass: "text-chart-3",
                  borderClass: "border-chart-3/30",
                  bgClass: "bg-chart-3/10",
                },
                {
                  icon: <Trophy className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2" />,
                  label: "Logros",
                  value: `${unlockedAchievements.length}/${achievements.length}`,
                  colorClass: "text-chart-4",
                  borderClass: "border-chart-4/30",
                  bgClass: "bg-chart-4/10",
                },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card
                    className={`p-4 bg-card/90 ${stat.borderClass} ${stat.bgClass} text-center backdrop-blur-sm transition-all duration-300 hover:shadow-lg`}
                  >
                    <motion.div
                      className={stat.colorClass}
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: index * 0.5 }}
                    >
                      {stat.icon}
                    </motion.div>
                    <p className="text-xs sm:text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className={`text-lg sm:text-xl font-bold ${stat.colorClass}`}>{stat.value}</p>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="xl:col-span-5 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
          >
            <AnimatePresence>
              {[
                { component: <DetailedStats />, borderClass: "border-primary/30", bgClass: "bg-primary/5" },
                { component: <PlanetsPanel />, borderClass: "border-secondary/30", bgClass: "bg-secondary/5" },
                { component: <UpgradesShop />, borderClass: "border-accent/30", bgClass: "bg-accent/5" },
                { component: <AchievementsPanel />, borderClass: "border-chart-4/30", bgClass: "bg-chart-4/5" },
              ].map((panel, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="h-fit"
                >
                  <Card
                    className={`p-4 sm:p-6 bg-card/90 ${panel.borderClass} ${panel.bgClass} backdrop-blur-sm transition-all duration-300 hover:shadow-lg`}
                  >
                    {panel.component}
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
