import { useAuth } from '../contexts/AuthContext'
export default function SettingsPage() {
  const { user } = useAuth()
  return (
    <div className="stagger">
      <div className="mb-8"><h1 className="text-2xl font-bold text-text-primary tracking-tight">Ajustes</h1></div>
      <div className="space-y-6">
        <div className="glass p-6"><h2 className="text-sm font-semibold text-text-primary mb-4">👤 Cuenta</h2><div className="space-y-4"><div><label className="block text-xs font-medium text-text-secondary mb-1.5">Email</label><input type="email" value={user?.email || ''} className="input-field max-w-md" disabled /></div><div><label className="block text-xs font-medium text-text-secondary mb-1.5">Plan</label><div className="flex items-center gap-3"><span className="badge badge-pro">PRO</span><span className="text-sm text-text-secondary">Escaneos ilimitados + PDF marca blanca</span></div></div></div></div>
        <div className="glass p-6"><h2 className="text-sm font-semibold text-text-primary mb-4">💳 Planes</h2><div className="grid grid-cols-1 md:grid-cols-2 gap-4"><div className="p-5 rounded-xl bg-surface-primary border border-border-subtle"><h3 className="text-base font-bold text-text-primary mb-1">Free</h3><p className="text-2xl font-bold text-text-primary mb-3">$0<span className="text-sm font-normal text-text-muted">/mes</span></p><ul className="space-y-2 text-xs text-text-secondary"><li>✓ 3 escaneos/mes</li><li>✓ Reporte básico</li><li>✓ Con marca de agua</li></ul></div><div className="p-5 rounded-xl bg-gradient-to-br from-prosoftom-red/10 to-prosoftom-navy/10 border border-prosoftom-red/20 relative"><span className="absolute top-3 right-3 badge badge-pro">Actual</span><h3 className="text-base font-bold text-text-primary mb-1">Pro</h3><p className="text-2xl font-bold text-text-primary mb-3">$49<span className="text-sm font-normal text-text-muted">/mes</span></p><ul className="space-y-2 text-xs text-text-secondary"><li>✓ Escaneos ilimitados</li><li>✓ PDF marca blanca</li><li>✓ Historial completo</li><li>✓ API access</li></ul></div></div></div>
      </div>
    </div>
  )
}
