import { addDays, endOfMonth, format, getDay, startOfMonth } from 'date-fns'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { useState } from 'react'
import type { AppData, Task } from '../types'
import { Button, Card } from '../components/UI'
import { TaskForm } from '../components/TaskForm'

export function Calendar({ data, setData }: { data: AppData; setData: React.Dispatch<React.SetStateAction<AppData>> }) {
  const [anchor, setAnchor] = useState(new Date()); const [selected, setSelected] = useState(format(new Date(), 'yyyy-MM-dd')); const [adding, setAdding] = useState(false)
  const start = startOfMonth(anchor); const end = endOfMonth(anchor); const cells: Date[] = []
  for (let i = 0; i < (getDay(start) + 6) % 7; i++) cells.push(addDays(start, i - ((getDay(start) + 6) % 7)))
  for (let d = cells.length ? addDays(cells[cells.length - 1], 1) : start; cells.length < 42; d = addDays(d, 1)) cells.push(d)
  const save = (task: Task) => setData(d => ({ ...d, tasks: [...d.tasks, task] }))
  return <div className="page"><header className="page-header"><div><p className="eyebrow">TIME & ATTENTION</p><h1>Calendar</h1><p>See commitments, deadlines, buffers, and goal balance in one place.</p></div><Button onClick={() => setAdding(true)}><Plus size={18}/> Add activity</Button></header>
    <Card className="calendar-card"><div className="calendar-toolbar"><button onClick={() => setAnchor(new Date(anchor.getFullYear(), anchor.getMonth() - 1, 1))}><ChevronLeft/></button><h2>{format(anchor, 'MMMM yyyy')}</h2><button onClick={() => setAnchor(new Date(anchor.getFullYear(), anchor.getMonth() + 1, 1))}><ChevronRight/></button><button className="today-button" onClick={() => setAnchor(new Date())}>Today</button></div><div className="weekdays">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => <span key={d}>{d}</span>)}</div><div className="month-grid">{cells.map(day => { const key = format(day, 'yyyy-MM-dd'); const tasks = data.tasks.filter(t => t.date === key && t.status !== 'cancelled'); return <button key={key} className={`${day.getMonth() !== anchor.getMonth() ? 'muted' : ''} ${key === selected ? 'selected' : ''}`} onClick={() => setSelected(key)}><b>{format(day, 'd')}</b><div>{tasks.slice(0, 3).map(t => <span key={t.id} style={{ borderColor: data.goals.find(g => g.id === t.goalId)?.color }}>{t.startTime} {t.title}</span>)}{tasks.length > 3 && <small>+{tasks.length - 3} more</small>}</div></button> })}</div></Card>
    <Card><div className="section-title"><div><span className="kicker">SELECTED DAY</span><h2>{format(new Date(selected + 'T12:00:00'), 'EEEE, MMMM d')}</h2></div><Button variant="secondary" onClick={() => setAdding(true)}><Plus size={16}/> Add</Button></div><div className="agenda">{data.tasks.filter(t => t.date === selected && t.status !== 'cancelled').sort((a,b) => a.startTime.localeCompare(b.startTime)).map(t => <div key={t.id}><time>{t.startTime}</time><span style={{ background: data.goals.find(g => g.id === t.goalId)?.color }}/><div><strong>{t.title}</strong><p>{t.duration} min · {t.priority} · {t.status}</p></div></div>)}{!data.tasks.some(t => t.date === selected) && <p className="muted-text">Nothing scheduled. This time remains available.</p>}</div></Card>
    {adding && <TaskForm data={data} date={selected} onSave={save} onClose={() => setAdding(false)}/>} 
  </div>
}
