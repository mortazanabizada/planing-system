import type { ButtonHTMLAttributes, PropsWithChildren, ReactNode } from 'react'
import { X } from 'lucide-react'

export function Card({ children, className = '' }: PropsWithChildren<{ className?: string }>) { return <section className={`card ${className}`}>{children}</section> }
export function Progress({ value, color = 'var(--accent)' }: { value: number; color?: string }) { return <div className="progress"><span style={{ width: `${Math.min(100, Math.max(0, value))}%`, background: color }} /></div> }
export function Button({ children, variant = 'primary', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost' | 'danger' }) { return <button className={`button ${variant}`} {...props}>{children}</button> }
export function Empty({ icon, title, text, action }: { icon: ReactNode; title: string; text: string; action?: ReactNode }) { return <div className="empty"><div className="empty-icon">{icon}</div><h3>{title}</h3><p>{text}</p>{action}</div> }
export function Modal({ title, children, onClose }: PropsWithChildren<{ title: string; onClose: () => void }>) { return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}><div className="modal"><header><h2>{title}</h2><button className="icon-button" onClick={onClose} aria-label="Close"><X size={20} /></button></header>{children}</div></div> }
export function Stat({ label, value, detail, tone }: { label: string; value: string; detail: string; tone?: string }) { return <Card className="stat"><div className="stat-dot" style={{ background: tone }} /><span>{label}</span><strong>{value}</strong><small>{detail}</small></Card> }
