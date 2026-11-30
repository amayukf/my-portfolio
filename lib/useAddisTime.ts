'use client'

import { useSyncExternalStore } from 'react'
import { profile } from '@/data/profile'

function getTimeString() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: profile.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return '--:--'
  }
}

let cachedTime = ''
const listeners = new Set<() => void>()
let intervalId: number | null = null

function subscribe(callback: () => void) {
  listeners.add(callback)
  if (typeof window !== 'undefined' && intervalId === null) {
    cachedTime = getTimeString()
    intervalId = window.setInterval(() => {
      cachedTime = getTimeString()
      listeners.forEach((fn) => fn())
    }, 15_000)
  }
  return () => {
    listeners.delete(callback)
    if (listeners.size === 0 && intervalId !== null) {
      window.clearInterval(intervalId)
      intervalId = null
    }
  }
}

function getSnapshot() {
  if (!cachedTime) cachedTime = getTimeString()
  return cachedTime
}

function getServerSnapshot() {
  return '--:--'
}

export function useAddisTime() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
