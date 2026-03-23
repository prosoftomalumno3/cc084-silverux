import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false), [email, setEmail] = useState(''), [password, setPassword] = useState(''), [error, setError] = useState(''), [loading, setLoading] = useState(false)
  const { signIn, signUp } = useAuth(); const navigate = useNavigate()
  const handleSubmit = async (e) => { e.preventDefault(); setError(''); setLoading(true); try { const { error: ae } = isSignUp ? await signUp(email, password) : await signIn(email, password); if (ae) setError(ae.message); else navigate('/dashboard') } catch { setError('Error.') } finally { setLoading(false) } }
  const handleDemo = async () => { setLoading(true); await signIn('demo@silverux.com', 'demo'); navigate('/dashboard') }
  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <div className="fixed inset-0 overflow-hidden pointer-events-none"><div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-prosoftom-red/5 rounded-full blur-[120px]" /><div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-prosoftom-navy/20 rounded-full blur-[100px]" /></div>
      <div className="w-full max-w-md relative z-10 animate-fade-in-up">
        <div className="text-center mb-8"><div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-prosoftom-red to-prosoftom-red-dark mb-4 shadow-xl shadow-prosoftom-red/20"><span className="text-2xl font-bold text-white">SU</span></div><h1 className="text-2xl font-bold text-text-primary">SilverUX Scanner</h1><p className="text-sm text-text-secondary mt-1">Audita tu web para la Silver Economy</p></div>
        <div className="glass p-8">
          <h2 className="text-lg font-semibold text-text-primary mb-6">{isSignUp ? 'Crear cuenta' : 'Iniciar sesión'}</h2>
          {error && <div className="mb-4 p-3 rounded-lg bg-danger/10 border border-danger/20 text-danger text-sm">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4"><div><label className="block text-xs font-medium text-text-secondary mb-1.5">Email</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" placeholder="tu@email.com" required /></div><div><label className="block text-xs font-medium text-text-secondary mb-1.5">Contraseña</label><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-field" placeholder="••••••" required minLength={6} /></div><button type="submit" disabled={loading} className="btn-primary w-full py-3 text-sm disabled:opacity-50">{loading ? 'Procesando...' : isSignUp ? 'Crear cuenta' : 'Iniciar sesión'}</button></form>
          <div className="mt-4 flex items-center gap-3"><div className="flex-1 h-px bg-border-default" /><span className="text-xs text-text-muted">o</span><div className="flex-1 h-px bg-border-default" /></div>
          <button onClick={handleDemo} className="btn-secondary w-full mt-4 py-2.5 text-sm">🔍 Entrar en modo Demo</button>
          <p className="mt-5 text-center text-xs text-text-muted">{isSignUp ? '¿Ya tienes cuenta?' : '¿No tienes cuenta?'}{' '}<button onClick={() => { setIsSignUp(!isSignUp); setError('') }} className="text-prosoftom-red-light font-medium">{isSignUp ? 'Inicia sesión' : 'Regístrate'}</button></p>
        </div>
      </div>
    </div>
  )
}
