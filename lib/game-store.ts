import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface Planet {
  id: string
  name: string
  emoji: string
  unlockCost: number
  multiplier: number
  unlocked: boolean
}

export interface Upgrade {
  id: string
  name: string
  description: string
  baseCost: number
  currentCost: number
  level: number
  effect: number
  type: "click" | "auto"
}

export interface Achievement {
  id: string
  name: string
  description: string
  requirement: number
  unlocked: boolean
  type: "minerals" | "clicks" | "upgrades"
}

export interface GameStats {
  totalMinerals: number
  totalClicks: number
  upgradesPurchased: number
  currentPlanet: string
}

interface GameState {
  // Resources
  minerals: number
  mineralsPerSecond: number
  mineralsPerClick: number

  // Game data
  planets: Planet[]
  upgrades: Upgrade[]
  achievements: Achievement[]
  stats: GameStats

  // Actions
  mine: () => void
  buyUpgrade: (upgradeId: string) => void
  unlockPlanet: (planetId: string) => void
  checkAchievements: () => void
  checkPlanetUnlocks: () => void

  // Getters
  getCurrentPlanet: () => Planet
  getNextPlanet: () => Planet | null
  getProgressToNextPlanet: () => number
}

const initialPlanets: Planet[] = [
  {
    id: "earth",
    name: "Tierra",
    emoji: "🌍",
    unlockCost: 0,
    multiplier: 1,
    unlocked: true,
  },
  {
    id: "moon",
    name: "Luna",
    emoji: "🌙",
    unlockCost: 1000,
    multiplier: 1.5,
    unlocked: false,
  },
  {
    id: "mars",
    name: "Marte",
    emoji: "🔴",
    unlockCost: 10000,
    multiplier: 2,
    unlocked: false,
  },
  {
    id: "jupiter",
    name: "Júpiter",
    emoji: "🪐",
    unlockCost: 100000,
    multiplier: 3,
    unlocked: false,
  },
  {
    id: "saturn",
    name: "Saturno",
    emoji: "🪐",
    unlockCost: 1000000,
    multiplier: 5,
    unlocked: false,
  },
]

const initialUpgrades: Upgrade[] = [
  {
    id: "better-pickaxe",
    name: "Mejor Pico",
    description: "+1 mineral por click",
    baseCost: 10,
    currentCost: 10,
    level: 0,
    effect: 1,
    type: "click",
  },
  {
    id: "mining-drill",
    name: "Taladro Minero",
    description: "+0.5 minerales por segundo",
    baseCost: 50,
    currentCost: 50,
    level: 0,
    effect: 0.5,
    type: "auto",
  },
  {
    id: "laser-cutter",
    name: "Cortador Láser",
    description: "+5 minerales por click",
    baseCost: 200,
    currentCost: 200,
    level: 0,
    effect: 5,
    type: "click",
  },
  {
    id: "auto-miner",
    name: "Minero Automático",
    description: "+2 minerales por segundo",
    baseCost: 500,
    currentCost: 500,
    level: 0,
    effect: 2,
    type: "auto",
  },
]

const initialAchievements: Achievement[] = [
  // Clicking achievements
  {
    id: "first-click",
    name: "Primer Click",
    description: "Realiza tu primer click",
    requirement: 1,
    unlocked: false,
    type: "clicks",
  },
  {
    id: "hundred-clicks",
    name: "Clickeador",
    description: "Realiza 100 clicks",
    requirement: 100,
    unlocked: false,
    type: "clicks",
  },
  {
    id: "thousand-clicks",
    name: "Maestro del Click",
    description: "Realiza 1,000 clicks",
    requirement: 1000,
    unlocked: false,
    type: "clicks",
  },
  {
    id: "ten-thousand-clicks",
    name: "Leyenda del Click",
    description: "Realiza 10,000 clicks",
    requirement: 10000,
    unlocked: false,
    type: "clicks",
  },

  // Mineral achievements
  {
    id: "first-hundred",
    name: "Primeros Minerales",
    description: "Acumula 100 minerales",
    requirement: 100,
    unlocked: false,
    type: "minerals",
  },
  {
    id: "first-thousand",
    name: "Mil Minerales",
    description: "Acumula 1,000 minerales",
    requirement: 1000,
    unlocked: false,
    type: "minerals",
  },
  {
    id: "ten-thousand-minerals",
    name: "Rico Minero",
    description: "Acumula 10,000 minerales",
    requirement: 10000,
    unlocked: false,
    type: "minerals",
  },
  {
    id: "hundred-thousand-minerals",
    name: "Magnate Espacial",
    description: "Acumula 100,000 minerales",
    requirement: 100000,
    unlocked: false,
    type: "minerals",
  },
  {
    id: "million-minerals",
    name: "Millonario Cósmico",
    description: "Acumula 1,000,000 minerales",
    requirement: 1000000,
    unlocked: false,
    type: "minerals",
  },

  // Upgrade achievements
  {
    id: "first-upgrade",
    name: "Primera Mejora",
    description: "Compra tu primera mejora",
    requirement: 1,
    unlocked: false,
    type: "upgrades",
  },
  {
    id: "five-upgrades",
    name: "Mejorador",
    description: "Compra 5 mejoras",
    requirement: 5,
    unlocked: false,
    type: "upgrades",
  },
  {
    id: "twenty-upgrades",
    name: "Tecnólogo",
    description: "Compra 20 mejoras",
    requirement: 20,
    unlocked: false,
    type: "upgrades",
  },
  {
    id: "fifty-upgrades",
    name: "Innovador",
    description: "Compra 50 mejoras",
    requirement: 50,
    unlocked: false,
    type: "upgrades",
  },
]

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      // Initial state
      minerals: 0,
      mineralsPerSecond: 0,
      mineralsPerClick: 1,
      planets: initialPlanets,
      upgrades: initialUpgrades,
      achievements: initialAchievements,
      stats: {
        totalMinerals: 0,
        totalClicks: 0,
        upgradesPurchased: 0,
        currentPlanet: "earth",
      },

      // Actions
      mine: () => {
        const state = get()
        const currentPlanet = state.getCurrentPlanet()
        const mineralsGained = Math.floor(state.mineralsPerClick * currentPlanet.multiplier)

        set((state) => ({
          minerals: state.minerals + mineralsGained,
          stats: {
            ...state.stats,
            totalMinerals: state.stats.totalMinerals + mineralsGained,
            totalClicks: state.stats.totalClicks + 1,
          },
        }))

        get().checkPlanetUnlocks()
        get().checkAchievements()
      },

      buyUpgrade: (upgradeId: string) => {
        const state = get()
        const upgrade = state.upgrades.find((u) => u.id === upgradeId)

        if (!upgrade || state.minerals < upgrade.currentCost) return

        set((state) => {
          const newUpgrades = state.upgrades.map((u) => {
            if (u.id === upgradeId) {
              const newLevel = u.level + 1
              const newCost = Math.floor(u.baseCost * Math.pow(1.15, newLevel))
              return {
                ...u,
                level: newLevel,
                currentCost: newCost,
              }
            }
            return u
          })

          const newMineralsPerClick =
            upgrade.type === "click" ? state.mineralsPerClick + upgrade.effect : state.mineralsPerClick

          const newMineralsPerSecond =
            upgrade.type === "auto" ? state.mineralsPerSecond + upgrade.effect : state.mineralsPerSecond

          return {
            minerals: state.minerals - upgrade.currentCost,
            upgrades: newUpgrades,
            mineralsPerClick: newMineralsPerClick,
            mineralsPerSecond: newMineralsPerSecond,
            stats: {
              ...state.stats,
              upgradesPurchased: state.stats.upgradesPurchased + 1,
            },
          }
        })

        get().checkAchievements()
      },

      unlockPlanet: (planetId: string) => {
        const state = get()
        const planet = state.planets.find((p) => p.id === planetId)

        if (!planet || state.stats.totalMinerals < planet.unlockCost || planet.unlocked) return

        set((state) => ({
          planets: state.planets.map((p) => (p.id === planetId ? { ...p, unlocked: true } : p)),
          stats: {
            ...state.stats,
            currentPlanet: planetId,
          },
        }))
      },

      checkPlanetUnlocks: () => {
        const state = get()

        state.planets.forEach((planet) => {
          if (!planet.unlocked && state.stats.totalMinerals >= planet.unlockCost) {
            // Auto-unlock planet but don't auto-switch to it
            set((state) => ({
              planets: state.planets.map((p) => (p.id === planet.id ? { ...p, unlocked: true } : p)),
            }))
          }
        })
      },

      checkAchievements: () => {
        const state = get()

        set((state) => ({
          achievements: state.achievements.map((achievement) => {
            if (achievement.unlocked) return achievement

            let currentValue = 0
            switch (achievement.type) {
              case "clicks":
                currentValue = state.stats.totalClicks
                break
              case "minerals":
                currentValue = state.stats.totalMinerals
                break
              case "upgrades":
                currentValue = state.stats.upgradesPurchased
                break
            }

            if (currentValue >= achievement.requirement) {
              return { ...achievement, unlocked: true }
            }

            return achievement
          }),
        }))
      },

      // Getters
      getCurrentPlanet: () => {
        const state = get()
        return state.planets.find((p) => p.id === state.stats.currentPlanet) || state.planets[0]
      },

      getNextPlanet: () => {
        const state = get()
        const currentIndex = state.planets.findIndex((p) => p.id === state.stats.currentPlanet)
        return currentIndex < state.planets.length - 1 ? state.planets[currentIndex + 1] : null
      },

      getProgressToNextPlanet: () => {
        const state = get()
        const nextPlanet = state.getNextPlanet()
        if (!nextPlanet) return 100

        return Math.min((state.stats.totalMinerals / nextPlanet.unlockCost) * 100, 100)
      },
    }),
    {
      name: "space-miner-game",
    },
  ),
)

// Auto-mining interval
if (typeof window !== "undefined") {
  setInterval(() => {
    const state = useGameStore.getState()
    if (state.mineralsPerSecond > 0) {
      const currentPlanet = state.getCurrentPlanet()
      const mineralsGained = Math.floor(state.mineralsPerSecond * currentPlanet.multiplier)

      useGameStore.setState((state) => ({
        minerals: state.minerals + mineralsGained,
        stats: {
          ...state.stats,
          totalMinerals: state.stats.totalMinerals + mineralsGained,
        },
      }))

      state.checkPlanetUnlocks()
      state.checkAchievements()
    }
  }, 1000)
}
