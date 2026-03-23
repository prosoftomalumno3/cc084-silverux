import { demoScans } from '../lib/demoData'
export default function HistoryPage() {
  const scoreColor = (s) => s >= 70 ? 'text-success' : s >= 50 ? 'text-warning' : 'text-danger'
  return (
    <div className="stagger">
      <div className="mb-8"><h1 className="text-2xl font-bold text-text-primary tracking-tight">Historial</h1><p className="text-sm text-text-secondary mt-1">Todos tus escaneos anteriores</p></div>
      <div className="glass overflow-hidden">
        <table className="w-full text-xs">
          <thead><tr className="border-b border-border-default"><th className="text-left py-3 px-4 text-text-muted font-medium">URL</th><th className="text-center py-3 px-4 text-text-muted font-medium">Silver Score</th><th className="text-center py-3 px-4 text-text-muted font-medium">UX</th><th className="text-center py-3 px-4 text-text-muted font-medium">Copy</th><th className="text-center py-3 px-4 text-text-muted font-medium">Críticos</th><th className="text-left py-3 px-4 text-text-muted font-medium">Fecha</th></tr></thead>
          <tbody>{demoScans.map((s) => (
            <tr key={s.id} className="border-b border-border-subtle hover:bg-surface-tertiary/50 transition-colors">
              <td className="py-3 px-4 text-text-primary font-medium">{s.url}</td>
              <td className={`py-3 px-4 text-center font-bold text-lg ${scoreColor(s.overall_score)}`}>{s.overall_score}</td>
              <td className={`py-3 px-4 text-center ${scoreColor(s.ux_score)}`}>{s.ux_score}</td>
              <td className={`py-3 px-4 text-center ${scoreColor(s.copy_score)}`}>{s.copy_score}</td>
              <td className="py-3 px-4 text-center text-danger">{s.issues.critical.length}</td>
              <td className="py-3 px-4 text-text-muted">{new Date(s.created_at).toLocaleDateString('es-ES')}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  )
}
