import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: '📊' },
  { path: '/scanner', label: 'Escáner', icon: '🔍' },
  { path: '/history', label: 'Historial', icon: '📋' },
  { path: '/settings', label: 'Ajustes', icon: '⚙️' },
]
export default function Sidebar() {
  const { user, signOut, isDemoMode } = useAuth(); const navigate = useNavigate()
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[260px] bg-surface-secondary border-r border-border-default flex flex-col z-50">
      <div className="px-5 py-5 border-b border-border-default"><div className="flex items-center gap-3"><div className="w-9 h-9 rounded-xl bg-gradient-to-br from-prosoftom-red to-prosoftom-red-dark flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-prosoftom-red/20">SU</div><div><h1 className="text-base font-bold text-text-primary tracking-tight">SilverUX</h1><span className="text-[0.65rem] text-text-muted font-medium uppercase tracking-wider">by ProSoftom</span></div></div></div>
      <nav className="flex-1 py-4 px-3"><ul className="space-y-1">{navItems.map((item) => (<li key={item.path}><NavLink to={item.path} className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? 'bg-prosoftom-red/10 text-prosoftom-red-light border border-prosoftom-red/20' : 'text-text-secondary hover:text-text-primary hover:bg-surface-tertiary'}`}><span className="text-lg">{item.icon}</span>{item.label}</NavLink></li>))}</ul>
        <div className="mt-6 mx-1"><div className="glass p-4 rounded-xl bg-gradient-to-br from-prosoftom-red/5 to-prosoftom-navy/10"><div className="flex items-center gap-2 mb-2"><span className="text-sm">⚡</span><span className="text-xs font-semibold text-prosoftom-red-light">PLAN PRO</span></div><p className="text-xs text-text-secondary leading-relaxed mb-3">Escaneos ilimitados + PDF marca blanca.</p><button className="btn-primary w-full text-xs py-2">Actualizar Plan</button></div></div>
      </nav>
      <div className="px-4 py-4 border-t border-border-default"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-prosoftom-navy-light flex items-center justify-center text-xs font-bold text-text-primary">{user?.email?.charAt(0).toUpperCase() || 'U'}</div><div className="flex-1 min-w-0"><p className="text-xs font-medium text-text-primary truncate">{user?.email || 'demo'}</p><p className="text-[0.65rem] text-text-muted">{isDemoMode ? '🟡 Demo' : '🟢 On'}</p></div><button onClick={async () => { await signOut(); navigate('/login') }} className="btn-ghost p-1.5 text-text-muted hover:text-danger">↗</button></div></div>
    </aside>
  )
}
