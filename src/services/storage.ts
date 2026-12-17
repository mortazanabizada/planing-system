import type { AppData } from '../types'
import { createSeedData } from '../data/seed'

const STORAGE_KEY = 'northstar-2027-data'

export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return createSeedData()
    const saved = JSON.parse(raw) as AppData
    const seed = createSeedData()
    return { ...seed, ...saved, settings: { ...seed.settings, ...saved.settings } }
  } catch { return createSeedData() }
}

export function saveData(data: AppData) { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)) }

export function exportData(data: AppData) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url; link.download = `northstar-backup-${new Date().toISOString().slice(0, 10)}.json`; link.click()
  URL.revokeObjectURL(url)
}

export async function importData(file: File): Promise<AppData> {
  const parsed = JSON.parse(await file.text()) as AppData
  if (!parsed || !Array.isArray(parsed.goals) || !Array.isArray(parsed.tasks) || !parsed.settings) throw new Error('This is not a valid Northstar backup.')
  return parsed
}
