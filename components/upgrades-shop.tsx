"use client"

import { useGameStore } from "@/lib/game-store"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Pickaxe, Zap, ShoppingCart, Lock } from "lucide-react"

export function UpgradesShop() {
  const { minerals, upgrades, buyUpgrade } = useGameStore()

  const getUpgradeIcon = (type: string) => {
    return type === "click" ? <Pickaxe className="w-5 h-5" /> : <Zap className="w-5 h-5" />
  }

  const getUpgradeColor = (type: string) => {
    return type === "click" ? "text-orange-400" : "text-blue-400"
  }

  const canAfford = (cost: number) => minerals >= cost

  const handleUpgradePurchase = (upgradeId: string) => {
    buyUpgrade(upgradeId)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <ShoppingCart className="w-5 h-5 text-purple-400" />
        <h3 className="text-lg font-bold text-purple-400">Tienda de Mejoras</h3>
      </div>

      {upgrades.map((upgrade, index) => (
        <motion.div
          key={upgrade.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.02, x: 5 }}
          whileTap={{ scale: 0.98 }}
        >
          <Card
            className={`p-4 transition-all duration-200 ${
              canAfford(upgrade.currentCost)
                ? "bg-black/40 border-purple-500/50 hover:border-purple-400/70 hover:shadow-lg hover:shadow-purple-500/20"
                : "bg-black/20 border-gray-600/30"
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <motion.div
                  className={getUpgradeColor(upgrade.type)}
                  animate={{
                    rotate: canAfford(upgrade.currentCost) ? [0, 10, -10, 0] : 0,
                  }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  {getUpgradeIcon(upgrade.type)}
                </motion.div>
                <div>
                  <h4 className="font-semibold text-sm">{upgrade.name}</h4>
                  <p className="text-xs text-gray-400">{upgrade.description}</p>
                </div>
              </div>
              {upgrade.level > 0 && (
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                >
                  <Badge variant="secondary" className="text-xs">
                    Nv. {upgrade.level}
                  </Badge>
                </motion.div>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="text-xs">
                <p className="text-yellow-400 font-semibold">💎 {upgrade.currentCost.toLocaleString()}</p>
                {upgrade.type === "click" && <p className="text-orange-300">+{upgrade.effect} por click</p>}
                {upgrade.type === "auto" && <p className="text-blue-300">+{upgrade.effect}/seg</p>}
              </div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={() => handleUpgradePurchase(upgrade.id)}
                  disabled={!canAfford(upgrade.currentCost)}
                  size="sm"
                  className={`text-xs ${
                    canAfford(upgrade.currentCost)
                      ? "bg-purple-600 hover:bg-purple-500"
                      : "bg-gray-600 cursor-not-allowed"
                  }`}
                >
                  {canAfford(upgrade.currentCost) ? "Comprar" : <Lock className="w-3 h-3" />}
                </Button>
              </motion.div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
