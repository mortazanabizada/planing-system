import { format, parseISO, startOfWeek, endOfWeek, isWithinInterval } from 'date-fns'
import type { AppData } from '../types'

export function dayMetrics(data: AppData, date: string) {
  const tasks = data.tasks.filter(t => t.date === date && t.status !== 'cancelled')
  const complete = tasks.filter(t => t.status === 'completed')
  return { tasks, complete, plannedMinutes: tasks.reduce((s, t) => s + t.duration, 0), actualMinutes: tasks.reduce((s, t) => s + t.actualMinutes, 0), rate: tasks.length ? Math.round(complete.length / tasks.length * 100) : 0 }
}

export function goalProgress(data: AppData, goalId: string) {
  const goal = data.goals.find(g => g.id === goalId)
  if (!goal) return 0
  const milestoneProgress = goal.milestones.length ? goal.milestones.reduce((s, m) => s + Math.min(100, m.current / Math.max(1, m.target) * 100), 0) / goal.milestones.length : goal.progress
  const completedTasks = data.tasks.filter(t => t.goalId === goalId && t.status === 'completed').length
  return Math.round(Math.min(100, Math.max(goal.progress, milestoneProgress, completedTasks * .5)))
}

export function weeklyData(data: AppData, anchor: Date) {
  const start = startOfWeek(anchor, { weekStartsOn: 1 }); const end = endOfWeek(anchor, { weekStartsOn: 1 })
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(start); date.setDate(start.getDate() + i); const key = format(date, 'yyyy-MM-dd'); const m = dayMetrics(data, key)
    return { day: format(date, 'EEE'), planned: Math.round(m.plannedMinutes / 6) / 10, actual: Math.round(m.actualMinutes / 6) / 10, rate: m.rate }
  })
}

export function periodTasks(data: AppData, start: Date, end: Date) { return data.tasks.filter(t => isWithinInterval(parseISO(t.date), { start, end })) }
