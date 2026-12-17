import { differenceInCalendarDays, format } from 'date-fns'
import { ArrowUpRight, CalendarClock, CheckCircle2, Clock3, Sparkles, Target } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import type { AppData } from '../types'
import type { Page } from '../components/Layout'
import { Card, Progress, Stat } from '../components/UI'
import { dayMetrics, goalProgress, weeklyData } from '../analytics/metrics'

export function Dashboard({ data, setPage }: { data: AppData; setPage: (p: Page) => void }) {
  const today = format(new Date(), 'yyyy-MM-dd'); const metrics = dayMetrics(data, today); const weekly = weeklyData(data, new Date())
  const testDaf = differenceInCalendarDays(new Date('2027-05-01T12:00:00'), new Date())
  const deadlines = [...data.goals].sort((a, b) => a.deadline.localeCompare(b.deadline)).slice(0, 3)
  return <div className="page">
    <header className="page-header"><div><p className="eyebrow">{format(new Date(), 'EEEE · MMMM d, yyyy')}</p><h1>Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'}, {data.settings.userName}.</h1><p>Your strategy becomes real through today’s focused work.</p></div><button className="button primary" onClick={() => setPage('today')}><Sparkles size={18} /> Plan my day</button></header>
    <div className="hero-grid">
      <Card className="today-hero"><div className="section-title"><div><span className="kicker">TODAY’S MOMENTUM</span><h2>{metrics.rate}% complete</h2></div><div className="ring" style={{ '--value': `${metrics.rate * 3.6}deg` } as React.CSSProperties}><span>{metrics.complete.length}/{metrics.tasks.length}</span></div></div><Progress value={metrics.rate} /><div className="hero-stats"><span><Clock3 size={17} /> {Math.round(metrics.plannedMinutes / 6) / 10}h planned</span><span><CheckCircle2 size={17} /> {Math.round(metrics.actualMinutes / 6) / 10}h actual</span></div><button className="text-button" onClick={() => setPage('today')}>Open today’s command center <ArrowUpRight size={16} /></button></Card>
      <Card className="countdown"><span className="kicker">TESTDAF · MAY 1, 2027</span><strong>{testDaf > 0 ? testDaf : 0}</strong><h3>days remaining</h3><p>German receives increased planning priority as the examination approaches.</p><Progress value={Math.max(0, Math.min(100, 100 - testDaf / 1.2))} color="#ef8354" /></Card>
    </div>
    <div className="stat-grid"><Stat label="This week" value={`${weekly.reduce((s, d) => s + d.actual, 0).toFixed(1)}h`} detail="focused work recorded" tone="#13a38e" /><Stat label="Tasks completed" value={`${data.tasks.filter(t => t.status === 'completed').length}`} detail="across all goals" tone="#7c6ff7" /><Stat label="Active goals" value={`${data.goals.filter(g => g.active).length}`} detail="strategic areas" tone="#ef8354" /><Stat label="Workload" value={`${data.settings.dailyCapacity}%`} detail="of available time" tone="#2d9cdb" /></div>
    <div className="two-col">
      <Card><div className="section-title"><div><span className="kicker">WEEKLY RHYTHM</span><h2>Planned vs. actual</h2></div><button className="text-button" onClick={() => setPage('analytics')}>Full report</button></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={weekly}><defs><linearGradient id="actual" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#13a38e" stopOpacity={.5}/><stop offset="1" stopColor="#13a38e" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="var(--border)" vertical={false}/><XAxis dataKey="day" axisLine={false} tickLine={false}/><Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12 }}/><Area type="monotone" dataKey="planned" stroke="#7c6ff7" fill="none" strokeDasharray="5 5"/><Area type="monotone" dataKey="actual" stroke="#13a38e" fill="url(#actual)" strokeWidth={3}/></AreaChart></ResponsiveContainer></div></Card>
      <Card><div className="section-title"><div><span className="kicker">UPCOMING</span><h2>Strategic deadlines</h2></div><CalendarClock size={21}/></div><div className="deadline-list">{deadlines.map(g => <div key={g.id}><div className="goal-icon" style={{ color: g.color, background: `${g.color}18` }}>{g.icon}</div><div><strong>{g.name}</strong><span>{format(new Date(g.deadline + 'T12:00:00'), 'MMM d, yyyy')}</span></div><b>{goalProgress(data, g.id)}%</b></div>)}</div></Card>
    </div>
    <Card><div className="section-title"><div><span className="kicker">YOUR NORTHSTAR</span><h2>2027 goal portfolio</h2></div><button className="text-button" onClick={() => setPage('goals')}>Manage strategy</button></div><div className="goal-strip">{data.goals.map(g => { const p = goalProgress(data, g.id); return <div key={g.id} className="goal-mini"><div className="goal-icon" style={{ color: g.color, background: `${g.color}18` }}>{g.icon}</div><div><span>{g.name}</span><strong>{p}%</strong><Progress value={p} color={g.color}/></div></div> })}</div></Card>
  </div>
}
