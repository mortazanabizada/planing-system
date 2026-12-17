export type GoalKey = 'math' | 'physics' | 'german' | 'content' | 'teaching' | 'fitness' | 'technology'
export type Priority = 'low' | 'medium' | 'high' | 'critical'
export type TaskStatus = 'planned' | 'completed' | 'postponed' | 'cancelled'
export type DayPeriod = 'morning' | 'afternoon' | 'evening'

export interface Milestone { id: string; title: string; target: number; current: number; unit: string; dueDate: string; completed: boolean }
export interface Goal { id: GoalKey | string; name: string; icon: string; color: string; description: string; start: string; target: string; deadline: string; progress: number; milestones: Milestone[]; active: boolean }
export interface Objective { id: string; goalId: string; title: string; period: 'year' | 'month' | 'week'; startDate: string; endDate: string; progress: number }
export interface Task {
  id: string; title: string; description: string; goalId: string; date: string; period: DayPeriod; startTime: string; endTime: string;
  duration: number; priority: Priority; expectedResult: string; status: TaskStatus; actualMinutes: number; notes: string; outcome: string;
  difficulty: 0 | 1 | 2 | 3 | 4 | 5; deadline?: string; postponements: number; createdAt: string;
}
export interface Reflection { date: string; accomplished: string; learned: string; difficulties: string; improve: string; tomorrow: string }
export interface ActivityLog { id: string; goalId: string; date: string; title: string; metric: string; value: number; unit: string; notes: string }
export interface ContentItem { id: string; title: string; platform: 'YouTube' | 'Instagram' | 'Facebook'; status: 'idea' | 'script' | 'recording' | 'editing' | 'scheduled' | 'published'; publishDate: string; views: number; engagement: number }
export interface Student { id: string; name: string; className: 'German' | 'English'; attendance: number; performance: number; notes: string }
export interface Workout { id: string; date: string; focus: string; exercises: string; duration: number; completed: boolean; weight?: number }
export interface AppSettings { theme: 'light' | 'dark'; bufferMinutes: number; workStart: string; workEnd: string; dailyCapacity: number; userName: string }
export interface AppData {
  version: number; goals: Goal[]; objectives: Objective[]; tasks: Task[]; reflections: Reflection[]; logs: ActivityLog[];
  content: ContentItem[]; students: Student[]; workouts: Workout[]; settings: AppSettings;
}
