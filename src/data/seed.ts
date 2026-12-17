import type { AppData, Goal, GoalKey } from '../types'

const iso = (month: number, day: number) => `2027-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
const milestone = (id: string, title: string, target: number, unit: string, dueDate = iso(12, 31)) => ({ id, title, target, current: 0, unit, dueDate, completed: false })

export const goalMeta: Record<GoalKey, { name: string; icon: string; color: string }> = {
  math: { name: 'Mathematics', icon: '∑', color: '#7c6ff7' },
  physics: { name: 'Physics', icon: 'φ', color: '#2d9cdb' },
  german: { name: 'German C1', icon: 'DE', color: '#ef8354' },
  content: { name: 'Content Creation', icon: '▶', color: '#e65f76' },
  teaching: { name: 'Online Teaching', icon: 'Aa', color: '#13a38e' },
  fitness: { name: 'Physical Fitness', icon: '＋', color: '#84a93b' },
  technology: { name: 'Technology & Research', icon: 'AI', color: '#9867c5' },
}

const makeGoal = (id: GoalKey, description: string, target: string, deadline: string, milestones: ReturnType<typeof milestone>[]): Goal => ({
  id, ...goalMeta[id], description, start: 'Baseline assessment', target, deadline, progress: 0, milestones, active: true,
})

export const createSeedData = (): AppData => ({
  version: 1,
  goals: [
    makeGoal('math', 'Build deep mathematical foundations and analytical thinking.', 'Complete a structured foundation-to-advanced curriculum', iso(12, 31), [milestone('m1', 'Study hours', 300, 'hours'), milestone('m2', 'Problems solved', 1200, 'problems'), milestone('m3', 'Assessments', 24, 'tests')]),
    makeGoal('physics', 'Understand fundamental laws, theory, applications, and scientific reasoning.', 'Complete core physics curriculum with practical problem solving', iso(12, 31), [milestone('p1', 'Study hours', 250, 'hours'), milestone('p2', 'Problems solved', 800, 'problems'), milestone('p3', 'Practical exercises', 24, 'exercises')]),
    makeGoal('german', 'Reach C1 proficiency and prepare for the TestDaF examination.', 'TestDaF-ready C1 German', iso(5, 1), [milestone('g1', 'Vocabulary learned', 4000, 'words', iso(5, 1)), milestone('g2', 'Mock exams', 12, 'exams', iso(4, 25)), milestone('g3', 'Study hours', 320, 'hours', iso(5, 1))]),
    makeGoal('content', 'Build an educational presence focused on teaching German.', 'Publish consistently on three platforms', iso(12, 31), [milestone('c1', 'Videos published', 100, 'videos'), milestone('c2', 'Audience', 10000, 'followers'), milestone('c3', 'Content views', 250000, 'views')]),
    makeGoal('teaching', 'Manage excellent German and English online classes.', 'Deliver measurable student progress', iso(12, 31), [milestone('t1', 'Lessons delivered', 180, 'lessons'), milestone('t2', 'Teaching hours', 240, 'hours'), milestone('t3', 'Average performance', 85, '%')]),
    makeGoal('fitness', 'Train consistently, improve fitness, and recover well.', 'Maintain six training days per week', iso(12, 31), [milestone('f1', 'Workouts', 280, 'sessions'), milestone('f2', 'Training hours', 300, 'hours'), milestone('f3', 'Consistent weeks', 40, 'weeks')]),
    makeGoal('technology', 'Continuously expand knowledge of modern technology and research.', 'Build a practical technology knowledge base', iso(12, 31), [milestone('r1', 'Research hours', 200, 'hours'), milestone('r2', 'Courses completed', 8, 'courses'), milestone('r3', 'Weekly summaries', 48, 'summaries')]),
  ],
  objectives: [
    { id: 'o1', goalId: 'german', title: 'Complete TestDaF foundation review', period: 'month', startDate: iso(1, 1), endDate: iso(1, 31), progress: 0 },
    { id: 'o2', goalId: 'fitness', title: 'Establish a sustainable six-day routine', period: 'month', startDate: iso(1, 1), endDate: iso(1, 31), progress: 0 },
  ],
  tasks: [], reflections: [], logs: [], content: [], students: [], workouts: [],
  settings: { theme: 'dark', bufferMinutes: 15, workStart: '07:00', workEnd: '21:00', dailyCapacity: 80, userName: 'Mortaza' },
})
