import { useCallback, useEffect, useState } from 'react'
import type { AppData } from '../types'
import { loadData, saveData } from '../services/storage'

export function useAppData() {
  const [data, setDataState] = useState<AppData>(loadData)
  const setData = useCallback((next: AppData | ((current: AppData) => AppData)) => setDataState(current => typeof next === 'function' ? next(current) : next), [])
  useEffect(() => { saveData(data); document.documentElement.dataset.theme = data.settings.theme }, [data])
  return { data, setData }
}
