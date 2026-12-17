import { useState } from 'react'
import type { AppData, DayPeriod, Priority, Task } from '../types'
import { Button, Modal } from './UI'

export function TaskForm({ data, date, initial, onSave, onClose }: { data: AppData; date: string; initial?: Task; onSave: (task: Task) => void; onClose: () => void }) {
  const [form, setForm] = useState({ title: initial?.title ?? '', description: initial?.description ?? '', goalId: initial?.goalId ?? 'german', period: initial?.period ?? 'morning' as DayPeriod, startTime: initial?.startTime ?? '08:00', duration: initial?.duration ?? 45, priority: initial?.priority ?? 'medium' as Priority, expectedResult: initial?.expectedResult ?? '' })
  const submit = (e: React.FormEvent) => { e.preventDefault(); const [h, m] = form.startTime.split(':').map(Number); const end = h * 60 + m + Number(form.duration); onSave({ ...(initial ?? {}), ...form, duration: Number(form.duration), id: initial?.id ?? crypto.randomUUID(), date: initial?.date ?? date, endTime: `${String(Math.floor(end / 60) % 24).padStart(2, '0')}:${String(end % 60).padStart(2, '0')}`, status: initial?.status ?? 'planned', actualMinutes: initial?.actualMinutes ?? 0, notes: initial?.notes ?? '', outcome: initial?.outcome ?? '', difficulty: initial?.difficulty ?? 0, postponements: initial?.postponements ?? 0, createdAt: initial?.createdAt ?? new Date().toISOString() }); onClose() }
  return <Modal title={initial ? 'Edit activity' : 'Add activity'} onClose={onClose}><form className="form-grid" onSubmit={submit}>
    <label className="full">Title<input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="What will you do?" /></label>
    <label className="full">Description<textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Useful context or instructions" /></label>
    <label>Development goal<select value={form.goalId} onChange={e => setForm({ ...form, goalId: e.target.value })}>{data.goals.filter(g => g.active).map(g => <option key={g.id} value={g.id}>{g.name}</option>)}</select></label>
    <label>Day period<select value={form.period} onChange={e => setForm({ ...form, period: e.target.value as DayPeriod })}><option value="morning">Morning</option><option value="afternoon">Afternoon</option><option value="evening">Evening</option></select></label>
    <label>Start time<input type="time" value={form.startTime} onChange={e => setForm({ ...form, startTime: e.target.value })} /></label>
    <label>Duration (minutes)<input type="number" min="10" max="360" value={form.duration} onChange={e => setForm({ ...form, duration: Number(e.target.value) })} /></label>
    <label>Priority<select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value as Priority })}><option>low</option><option>medium</option><option>high</option><option>critical</option></select></label>
    <label className="full">Expected result<input value={form.expectedResult} onChange={e => setForm({ ...form, expectedResult: e.target.value })} placeholder="A specific result you can verify" /></label>
    <div className="form-actions full"><Button type="button" variant="secondary" onClick={onClose}>Cancel</Button><Button type="submit">Save activity</Button></div>
  </form></Modal>
}
