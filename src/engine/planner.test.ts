import { describe, expect, it } from 'vitest'
import { createSeedData } from '../data/seed'
import { coachForDay, generatePlan, taskScore } from './planner'

describe('planning engine', () => {
  it('creates a realistic plan with linked goals and buffers', () => {
    const data = createSeedData()
    const plan = generatePlan(data, '2027-01-10')
    expect(plan.length).toBeGreaterThan(0)
    expect(plan.every(task => data.goals.some(goal => goal.id === task.goalId))).toBe(true)
    expect(plan.reduce((sum, task) => sum + task.duration, 0)).toBeLessThan(14 * 60)
  })

  it('gives approaching deadlines more urgency', () => {
    const data = createSeedData()
    expect(taskScore('german', data, '2027-04-20', 'medium')).toBeGreaterThan(taskScore('math', data, '2027-04-20', 'medium'))
  })

  it('never assumes an unrecorded day was successful', () => {
    const coach = coachForDay(createSeedData(), '2027-01-10')
    expect(coach.score).toBe(0)
    expect(coach.summary).toContain('No activities')
  })
})
