import { useState } from 'react'
import { Shield, Eye, EyeOff, ChevronRight, CheckCircle2, Zap, BarChart3 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const BRAND = '#9B122E'
const BRAND_DARK = '#7f0f26'

const stats = [
  { value: '1,847', label: 'procesos monitoreados hoy' },
  { value: 'S/ 14.2M', label: 'en licitaciones detectadas' },
  { value: '89%', label: 'probabilidad máx. detectada' },
]

const features = [
  { icon: Zap,       text: 'Radar de licitaciones en tiempo real' },
  { icon: BarChart3, text: 'ROI anual por cada ISO que posees' },
  { icon: CheckCircle2, text: 'Panel personalizado por empresa' },
]

export default function LoginPage() {
  const { login, error } = useAuth()
  const [ruc, setRuc] = useState('')
  const [pass, setPass] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 600))
    login(ruc.trim(), pass)
    setLoading(false)
  }

  function fillDemo(ruc, pw) { setRuc(ruc); setPass(pw) }

  return (
    <div className="min-h-screen flex">

      {/* ── Left panel ───────────────────────────────── */}
      <div className="hidden lg:flex flex-col justify-between w-[480px] shrink-0 p-10 text-white"
           style={{ background: `linear-gradient(160deg, ${BRAND} 0%, #5a0a1a 100%)` }}>

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-[11px] font-black tracking-[0.25em] text-white/80 uppercase">ICOCERT</div>
            <div className="text-xl font-black tracking-wide leading-none">ICO-CARE</div>
          </div>
        </div>

        {/* Headline */}
        <div className="space-y-6">
          <div>
            <p className="text-white/60 text-sm uppercase tracking-widest font-semibold mb-3">
              Inteligencia de licitaciones con IA
            </p>
            <h1 className="text-4xl font-black leading-tight">
              Tu ISO.<br />Tu ventaja.<br />
              <span className="text-white/70">Tu contrato.</span>
            </h1>
            <p className="text-white/60 mt-4 text-base leading-relaxed">
              Panel privado que convierte tu certificación en oportunidades
              de negocio concretas con el Estado peruano.
            </p>
          </div>

          {/* Features */}
          <div className="space-y-3">
            {features.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-sm text-white/80">{text}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/10">
            {stats.map(({ value, label }) => (
              <div key={label}>
                <div className="text-xl font-black text-white">{value}</div>
                <div className="text-[11px] text-white/50 mt-0.5 leading-tight">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-[11px] text-white/30">
          © 2025 ICOCERT · Todos los derechos reservados
        </div>
      </div>

      {/* ── Right panel (form) ───────────────────────── */}
      <div className="flex-1 flex flex-col items-center justify-center p-8"
           style={{ backgroundColor: '#F5F9EF' }}>

        {/* Mobile logo */}
        <div className="flex items-center gap-2 mb-8 lg:hidden">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
               style={{ backgroundColor: BRAND }}>
            <Shield className="w-4 h-4 text-white" />
          </div>
          <span className="font-black text-lg" style={{ color: BRAND }}>ICO-CARE</span>
        </div>

        <div className="w-full max-w-[400px]">
          <div className="mb-8">
            <h2 className="text-2xl font-black text-slate-900">Bienvenido</h2>
            <p className="text-slate-500 mt-1 text-sm">Accede a tu panel personalizado de licitaciones</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* RUC */}
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wider">
                RUC de la empresa
              </label>
              <input
                type="text"
                value={ruc}
                onChange={(e) => setRuc(e.target.value)}
                placeholder="Ej: 20501234567"
                maxLength={11}
                required
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 text-sm placeholder-slate-400 focus:outline-none transition-all"
                style={{ '--tw-ring-color': BRAND }}
                onFocus={(e) => { e.target.style.borderColor = BRAND; e.target.style.boxShadow = `0 0 0 3px ${BRAND}18` }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none' }}
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wider">
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 text-sm placeholder-slate-400 focus:outline-none transition-all pr-11"
                  onFocus={(e) => { e.target.style.borderColor = BRAND; e.target.style.boxShadow = `0 0 0 3px ${BRAND}18` }}
                  onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none' }}
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-medium">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg mt-2"
              style={{ backgroundColor: loading ? '#c0404d' : BRAND, boxShadow: `0 4px 20px ${BRAND}40` }}
              onMouseEnter={(e) => { if (!loading) e.target.style.backgroundColor = BRAND_DARK }}
              onMouseLeave={(e) => { if (!loading) e.target.style.backgroundColor = BRAND }}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Verificando...
                </span>
              ) : (
                <>Ingresar al panel <ChevronRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-6 p-4 bg-white border border-slate-200 rounded-xl">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              Credenciales de demostración
            </p>
            <div className="space-y-1.5">
              {[
                { label: 'Empresa con 3 ISOs', ruc: '20501234567', pw: 'demo123' },
                { label: 'Empresa con 1 ISO',  ruc: '20601234568', pw: 'demo456' },
              ].map(({ label, ruc: r, pw }) => (
                <button key={r} onClick={() => fillDemo(r, pw)}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors text-left group">
                  <div>
                    <div className="text-xs font-semibold text-slate-700">{label}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{r} / {pw}</div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-500 transition-colors" />
                </button>
              ))}
            </div>
          </div>

          <p className="text-center text-xs text-slate-400 mt-6">
            ¿Aún no tienes acceso?{' '}
            <span className="font-semibold cursor-pointer" style={{ color: BRAND }}>
              Contacta a ICOCERT
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
