"use client"

import { useEffect, useRef } from "react"

class SoundManager {
  private audioContext: AudioContext | null = null
  private initialized = false

  async initialize() {
    if (this.initialized || typeof window === "undefined") return

    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      this.initialized = true
    } catch (error) {
      console.log("Audio not supported")
    }
  }

  private createBeep(frequency: number, duration: number, volume = 0.1) {
    if (!this.audioContext) return

    const oscillator = this.audioContext.createOscillator()
    const gainNode = this.audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(this.audioContext.destination)

    oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime)
    oscillator.type = "sine"

    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime)
    gainNode.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.01)
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration)

    oscillator.start(this.audioContext.currentTime)
    oscillator.stop(this.audioContext.currentTime + duration)
  }

  playClickSound() {
    this.createBeep(800, 0.1, 0.05)
  }

  playUpgradeSound() {
    this.createBeep(1200, 0.2, 0.08)
    setTimeout(() => this.createBeep(1600, 0.15, 0.06), 100)
  }

  playAchievementSound() {
    this.createBeep(523, 0.2, 0.1) // C5
    setTimeout(() => this.createBeep(659, 0.2, 0.1), 150) // E5
    setTimeout(() => this.createBeep(784, 0.3, 0.1), 300) // G5
  }

  playPlanetUnlockSound() {
    this.createBeep(440, 0.3, 0.08) // A4
    setTimeout(() => this.createBeep(554, 0.3, 0.08), 200) // C#5
    setTimeout(() => this.createBeep(659, 0.4, 0.08), 400) // E5
  }
}

const soundManager = new SoundManager()

export function SoundManagerComponent() {
  const initialized = useRef(false)

  useEffect(() => {
    if (!initialized.current) {
      soundManager.initialize()
      initialized.current = true
    }
  }, [])

  return null
}

export { soundManager }
