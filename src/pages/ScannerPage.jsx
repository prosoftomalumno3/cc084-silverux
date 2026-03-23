import { useState } from 'react'
import { demoScans } from '../lib/demoData'

const loadingMessages = ['Analizando contraste y colores...', 'Midiendo áreas de clic...', 'Escaneando tamaños de fuente...', 'Evaluando edadismos en el copy...', 'Verificando transparencia de precios...', 'Generando recomendaciones...', 'Calculando Silver Score...']

export default function ScannerPage() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [loadingMsg, setLoadingMsg] = useState('')
  const [progress, setProgress] = useState(0)
  const [result, setResult] = useState(null)
  const [tab, setTab] = useState('ux')

  const handleScan = async () => {
    if (!url.trim()) return
    setLoading(true); setResult(null); setProgress(0)
    for (let i = 0; i < loadingMessages.length; i++) {
      setLoadingMsg(loadingMessages[i]); setProgress(((i + 1) / loadingMessages.length) * 100)
      await new Promise(r => setTimeout(r, 600 + Math.random() * 800))
    }
    setResult(demoScans[0]); setLoading(false)
  }

  const scoreColor = (s) => s >= 70 ? 'text-success' : s >= 50 ? 'text-warning' : 'text-danger'
  const scoreBg = (s) => s >= 70 ? 'from-success/20 to-success/5' : s >= 50 ? 'from-warning/20 to-warning/5' : 'from-danger/20 to-danger/5'

  return (
    <div className="stagger">
      <div className="mb-8"><h1 className="text-2xl font-bold text-text-primary tracking-tight">🔍 SilverUX Scanner</h1><p className="text-sm text-text-secondary mt-1">Introduce una URL y evalúa su accesibilidad para seniors</p></div>

      <div className="glass p-6 mb-6">
        <div className="flex gap-3"><input value={url} onChange={(e) => setUrl(e.target.value)} className="input-field flex-1" placeholder="https://ejemplo.com" /><button onClick={handleScan} disabled={!url.trim() || loading} className="btn-primary px-8 disabled:opacity-50">{loading ? 'Escaneando...' : '🔍 Escanear'}</button></div>
      </div>

      {loading && (
        <div className="glass p-8 animate-fade-in">
          <div className="text-center mb-6"><div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-prosoftom-red/10 to-prosoftom-navy/10 flex items-center justify-center"><span className="text-3xl animate-pulse">🔍</span></div><p className="text-sm font-medium text-text-primary">{loadingMsg}</p></div>
          <div className="h-3 bg-surface-tertiary rounded-full overflow-hidden mb-2"><div className="h-full bg-gradient-to-r from-prosoftom-red to-success rounded-full transition-all duration-500" style={{ width: `${progress}%` }} /></div>
          <p className="text-xs text-text-muted text-center">{progress.toFixed(0)}% completado</p>
        </div>
      )}

      {result && (
        <div className="space-y-6 animate-fade-in-up">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`glass p-6 text-center bg-gradient-to-br ${scoreBg(result.overall_score)}`}><p className="text-xs text-text-muted mb-1">SILVER SCORE TOTAL</p><p className={`text-5xl font-bold ${scoreColor(result.overall_score)}`}>{result.overall_score}</p><p className="text-xs text-text-muted mt-1">/100</p></div>
            <div className={`glass p-6 text-center bg-gradient-to-br ${scoreBg(result.ux_score)}`}><p className="text-xs text-text-muted mb-1">🎨 UX / ACCESIBILIDAD</p><p className={`text-4xl font-bold ${scoreColor(result.ux_score)}`}>{result.ux_score}</p></div>
            <div className={`glass p-6 text-center bg-gradient-to-br ${scoreBg(result.copy_score)}`}><p className="text-xs text-text-muted mb-1">📝 COPY / ÉTICA</p><p className={`text-4xl font-bold ${scoreColor(result.copy_score)}`}>{result.copy_score}</p></div>
          </div>

          <div className="glass p-6">
            <div className="flex gap-2 mb-4"><button onClick={() => setTab('ux')} className={`px-4 py-2 rounded-lg text-xs font-medium transition ${tab === 'ux' ? 'bg-prosoftom-red/10 text-prosoftom-red-light border border-prosoftom-red/20' : 'text-text-secondary hover:bg-surface-tertiary'}`}>🎨 UX / Técnico</button><button onClick={() => setTab('copy')} className={`px-4 py-2 rounded-lg text-xs font-medium transition ${tab === 'copy' ? 'bg-prosoftom-red/10 text-prosoftom-red-light border border-prosoftom-red/20' : 'text-text-secondary hover:bg-surface-tertiary'}`}>📝 Copy / Ética</button></div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-danger uppercase tracking-wider">🚨 Issues Críticos</h3>
              {result.issues.critical.filter(i => tab === 'ux' ? i.type === 'ux' : i.type === 'copy').map((i, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-danger/5 border border-danger/20"><div className="flex items-start gap-3"><span className="w-6 h-6 rounded-md bg-danger/10 flex items-center justify-center text-danger text-xs flex-shrink-0">✕</span><div><h4 className="text-sm font-medium text-text-primary">{i.title}</h4><p className="text-xs text-text-secondary mt-1">{i.detail}</p><span className="inline-block mt-1 text-[0.6rem] px-2 py-0.5 rounded-full bg-danger/10 text-danger font-medium">Impacto: {i.impact}</span></div></div></div>
              ))}
              {result.issues.critical.filter(i => tab === 'ux' ? i.type === 'ux' : i.type === 'copy').length === 0 && <p className="text-xs text-text-muted italic">Sin issues críticos en esta categoría ✅</p>}

              <h3 className="text-xs font-semibold text-warning uppercase tracking-wider mt-4">⚠️ Avisos</h3>
              {result.issues.warnings.filter(i => tab === 'ux' ? i.type === 'ux' : i.type === 'copy').map((i, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-warning/5 border border-warning/20"><div className="flex items-start gap-3"><span className="w-6 h-6 rounded-md bg-warning/10 flex items-center justify-center text-warning text-xs flex-shrink-0">!</span><div><h4 className="text-sm font-medium text-text-primary">{i.title}</h4><p className="text-xs text-text-secondary mt-1">{i.detail}</p></div></div></div>
              ))}

              <h3 className="text-xs font-semibold text-success uppercase tracking-wider mt-4">✅ Pasados</h3>
              {result.issues.passed.filter(i => tab === 'ux' ? i.type === 'ux' : i.type === 'copy').map((i, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-success/5 border border-success/20"><div className="flex items-start gap-3"><span className="w-6 h-6 rounded-md bg-success/10 flex items-center justify-center text-success text-xs flex-shrink-0">✓</span><div><h4 className="text-sm font-medium text-text-primary">{i.title}</h4><p className="text-xs text-text-secondary">{i.detail}</p></div></div></div>
              ))}
            </div>
          </div>

          <div className="glass p-6"><h3 className="text-sm font-semibold text-text-primary mb-3">💡 Recomendaciones</h3><ol className="space-y-2">{result.recommendations.map((r, i) => (<li key={i} className="flex items-start gap-2 text-xs text-text-secondary"><span className="w-5 h-5 rounded-full bg-prosoftom-red/10 text-prosoftom-red-light text-[0.6rem] font-bold flex items-center justify-center flex-shrink-0">{i+1}</span>{r}</li>))}</ol></div>
        </div>
      )}
    </div>
  )
}
