import { Link } from 'react-router-dom'
import { demoStats, demoScans } from '../lib/demoData'
export default function DashboardPage() {
  const scoreColor = (s) => s >= 70 ? 'text-success' : s >= 50 ? 'text-warning' : 'text-danger'
  return (
    <div className="stagger">
      <div className="flex items-center justify-between mb-8"><div><h1 className="text-2xl font-bold text-text-primary tracking-tight">Dashboard</h1><p className="text-sm text-text-secondary mt-1">Auditoría web para la Silver Economy</p></div><Link to="/scanner" className="btn-primary text-sm">🔍 Nuevo Escaneo</Link></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: '🔍', label: 'Escaneos totales', value: demoStats.totalScans },
          { icon: '🎯', label: 'Silver Score medio', value: demoStats.avgScore, change: scoreColor(demoStats.avgScore) === 'text-warning' ? '⚠️ Mejorable' : '' },
          { icon: '🚨', label: 'Issues detectados', value: demoStats.issuesFound },
          { icon: '✅', label: 'Issues corregidos', value: demoStats.issuesFixed, change: `${((demoStats.issuesFixed / demoStats.issuesFound) * 100).toFixed(0)}%` },
        ].map((s, i) => (
          <div key={i} className="glass glass-hover p-5"><div className="flex items-start justify-between mb-3"><span className="text-2xl">{s.icon}</span>{s.change && <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-warning/10 text-warning">{s.change}</span>}</div><p className="text-2xl font-bold text-text-primary">{s.value}</p><p className="text-xs text-text-secondary mt-1">{s.label}</p></div>
        ))}
      </div>
      <div className="glass p-6"><h2 className="text-sm font-semibold text-text-primary mb-4">📋 Últimos escaneos</h2><div className="space-y-3">{demoScans.map((s) => (
        <div key={s.id} className="p-4 rounded-xl bg-surface-primary/50 border border-border-subtle"><div className="flex items-center justify-between mb-2"><div><h3 className="text-sm font-medium text-text-primary">{s.url}</h3><p className="text-xs text-text-muted">{new Date(s.created_at).toLocaleDateString('es-ES')}</p></div><div className="text-right"><p className={`text-2xl font-bold ${scoreColor(s.overall_score)}`}>{s.overall_score}</p><p className="text-[0.6rem] text-text-muted">Silver Score</p></div></div><div className="flex gap-3 text-xs text-text-muted"><span>🎨 UX: {s.ux_score}</span><span>📝 Copy: {s.copy_score}</span><span>🚨 {s.issues.critical.length} críticos</span><span>⚠️ {s.issues.warnings.length} avisos</span></div></div>
      ))}</div></div>
    </div>
  )
}
