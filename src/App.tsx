import { useEffect, useState } from 'react'
import { format } from 'date-fns'
import { Layout, type Page } from './components/Layout'
import { useAppData } from './hooks/useAppData'
import { Dashboard } from './pages/Dashboard'
import { Today } from './pages/Today'
import { Calendar } from './pages/Calendar'
import { Goals } from './pages/Goals'
import { Modules } from './pages/Modules'
import { Analytics } from './pages/Analytics'
import { Settings } from './pages/Settings'
import { generatePlan } from './engine/planner'

export default function App() {
  const [page, setPage] = useState<Page>('dashboard'); const { data, setData } = useAppData()
  useEffect(() => {
    const today = format(new Date(), 'yyyy-MM-dd')
    setData(current => current.tasks.some(task => task.date === today) ? current : { ...current, tasks: [...current.tasks, ...generatePlan(current, today)] })
  }, [setData])
  const pages = { dashboard: <Dashboard data={data} setPage={setPage}/>, today: <Today data={data} setData={setData}/>, calendar: <Calendar data={data} setData={setData}/>, goals: <Goals data={data} setData={setData}/>, modules: <Modules data={data} setData={setData}/>, analytics: <Analytics data={data}/>, settings: <Settings data={data} setData={setData}/> }
  return <Layout page={page} setPage={setPage} data={data} updateTheme={()=>setData(d=>({...d,settings:{...d.settings,theme:d.settings.theme==='dark'?'light':'dark'}}))}>{pages[page]}</Layout>
}
