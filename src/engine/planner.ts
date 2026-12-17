import { differenceInCalendarDays } from 'date-fns'
import type { AppData, DayPeriod, Priority, Task } from '../types'

const priorityWeight: Record<Priority, number> = { low: 1, medium: 3, high: 6, critical: 10 }
const templates: Record<string, Array<{ title: string; duration: number; result: string }>> = {
  german: [{ title: 'TestDaF focused practice', duration: 75, result: 'Complete one timed skill exercise' }, { title: 'German vocabulary review', duration: 35, result: 'Learn and review 20 words' }],
  math: [{ title: 'Mathematics deep work', duration: 70, result: 'Study one concept and solve 8 problems' }],
  physics: [{ title: 'Physics study & problems', duration: 65, result: 'Study one law and solve 6 problems' }],
  fitness: [{ title: 'Gym training', duration: 75, result: 'Complete planned workout safely' }],
  technology: [{ title: 'Technology research', duration: 45, result: 'Read, take notes, and record one insight' }],
  content: [{ title: 'German teaching content', duration: 50, result: 'Advance one piece to its next stage' }],
  teaching: [{ title: 'Lesson preparation', duration: 40, result: 'Prepare lesson objective and materials' }],
}

const timeToMinutes = (time: string) => { const [h, m] = time.split(':').map(Number); return h * 60 + m }
const periodAt = (minutes: number): DayPeriod => minutes < 720 ? 'morning' : minutes < 1020 ? 'afternoon' : 'evening'

interface PlanCandidate {
  title: string
  duration: number
  result: string
  goalId: string
  score: number
  original?: Task
}

export function taskScore(goalId: string, data: AppData, date: string, priority: Priority = 'medium') {
  const goal = data.goals.find(g => g.id === goalId)
  if (!goal) return 0
  const days = differenceInCalendarDays(new Date(goal.deadline + 'T12:00:00'), new Date(date + 'T12:00:00'))
  const urgency = days <= 0 ? 20 : days <= 30 ? 12 : days <= 90 ? 7 : 2
  const attention = data.tasks.filter(t => t.goalId === goalId && t.status === 'completed').length
  return priorityWeight[priority] + urgency + (100 - goal.progress) / 20 + Math.max(0, 5 - attention / 5)
}

export function generatePlan(data: AppData, date: string): Task[] {
  const existing = data.tasks.filter(t => t.date === date && !['cancelled', 'postponed'].includes(t.status))
  if (existing.length) return existing
  const start = timeToMinutes(data.settings.workStart)
  const end = timeToMinutes(data.settings.workEnd)
  const budget = Math.floor((end - start) * data.settings.dailyCapacity / 100)
  const unfinished = data.tasks.filter(t => t.status === 'planned' && t.date < date && t.postponements < 3).slice(0, 2)
  const candidates: PlanCandidate[] = data.goals.filter(g => g.active).flatMap(g => (templates[g.id] ?? []).slice(0, 1).map(t => ({ ...t, goalId: g.id, score: taskScore(g.id, data, date, g.id === 'german' ? 'high' : 'medium') })))
    .sort((a, b) => b.score - a.score)
  let cursor = start; let used = 0
  const planned: Task[] = []
  const source: PlanCandidate[] = [...unfinished.map(t => ({ title: t.title, duration: t.duration, result: t.expectedResult, goalId: t.goalId, score: taskScore(t.goalId, data, date, t.priority), original: t })), ...candidates]
  for (const item of source) {
    if (used + item.duration + data.settings.bufferMinutes > budget || cursor + item.duration > end) continue
    const startTime = `${String(Math.floor(cursor / 60)).padStart(2, '0')}:${String(cursor % 60).padStart(2, '0')}`
    const finish = cursor + item.duration
    const endTime = `${String(Math.floor(finish / 60) % 24).padStart(2, '0')}:${String(finish % 60).padStart(2, '0')}`
    planned.push({ id: crypto.randomUUID(), title: item.title, description: 'Generated from your goals and current priorities.', goalId: item.goalId, date, period: periodAt(cursor), startTime, endTime, duration: item.duration, priority: item.goalId === 'german' ? 'high' : 'medium', expectedResult: item.result, status: 'planned', actualMinutes: 0, notes: '', outcome: '', difficulty: 0, postponements: item.original ? item.original.postponements + 1 : 0, createdAt: new Date().toISOString() })
    cursor += item.duration + data.settings.bufferMinutes; used += item.duration + data.settings.bufferMinutes
    if (planned.length >= 6) break
  }
  return planned
}

export function coachForDay(data: AppData, date: string) {
  const tasks = data.tasks.filter(t => t.date === date && t.status !== 'cancelled')
  const done = tasks.filter(t => t.status === 'completed')
  const rate = tasks.length ? Math.round(done.length / tasks.length * 100) : 0
  const planned = tasks.reduce((s, t) => s + t.duration, 0)
  const actual = tasks.reduce((s, t) => s + t.actualMinutes, 0)
  const repeated = tasks.filter(t => t.postponements >= 2)
  if (!tasks.length) return { score: 0, summary: 'No activities were planned for this day.', strength: 'You can still create a realistic plan.', improvement: 'Generate a plan and choose one meaningful priority.', tomorrow: 'Begin with the most deadline-sensitive goal.' }
  return {
    score: rate,
    summary: `You completed ${done.length} of ${tasks.length} activities and recorded ${Math.round(actual / 6) / 10} focused hours.`,
    strength: rate >= 80 ? 'Strong execution and follow-through.' : actual > planned * .7 ? 'You invested meaningful focused time.' : 'You recorded your actual performance honestly.',
    improvement: repeated.length ? `“${repeated[0].title}” has been postponed repeatedly. Shorten it or schedule it at a different time.` : rate < 60 ? 'Reduce tomorrow’s workload and protect the first priority block.' : actual > planned * 1.25 ? 'Tasks are taking longer than estimated; increase future duration estimates.' : 'Keep the workload steady and protect transition buffers.',
    tomorrow: repeated.length ? `Decide whether to split, reschedule, or cancel “${repeated[0].title}”.` : 'Continue the least-served active goal without overloading the day.',
  }
}
