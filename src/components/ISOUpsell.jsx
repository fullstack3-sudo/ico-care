import { Sparkles, Lock, ChevronRight, TrendingUp } from 'lucide-react'
import { isosDisponibles } from '../data/mockData'

const BRAND = '#9B122E'

function fmt(n) {
  if (n >= 1_000_000) return `S/ ${(n / 1_000_000).toFixed(1)}M`
  return `S/ ${(n / 1_000).toFixed(0)}K`
}

export default function ISOUpsell({ user }) {
  const userCodes = user.certificados.map((c) => c.codigo)
  const missing = isosDisponibles.filter((iso) => !userCodes.includes(iso.codigo))
  if (missing.length === 0) return null

  const totalExtra = missing.reduce((s, iso) => s + iso.licitacionesExtra, 0)
  const montoExtra = missing.reduce((s, iso) => s + iso.montoExtra, 0)

  return (
    <div className="bg-white border border-[#E8D0D5] rounded-2xl overflow-hidden">

      {/* Header */}
      <div className="px-6 py-4 border-b border-[#F0DDE0] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white"
               style={{ background: `linear-gradient(135deg, ${BRAND}, #5a0a1a)` }}>
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-black text-slate-900">
              Desbloquea más oportunidades
            </h2>
            <p className="text-xs text-slate-500">
              Con tus {user.certificados.length} ISOs accedes a {user.certificados.length === 1 ? '4' : user.certificados.length === 2 ? '9' : '12'} licitaciones ·{' '}
              <span className="font-bold" style={{ color: BRAND }}>
                Añade una ISO y accede a {totalExtra} más
              </span>
            </p>
          </div>
        </div>
        <div className="text-right hidden sm:block">
          <div className="text-[10px] text-slate-400 uppercase tracking-wider">Potencial adicional</div>
          <div className="text-lg font-black" style={{ color: BRAND }}>{fmt(montoExtra)}</div>
        </div>
      </div>

      {/* ISO cards */}
      <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {missing.map((iso) => (
          <div key={iso.codigo}
               className="rounded-xl border border-[#E8D0D5] bg-[#FEF7F8] p-4 hover:shadow-md transition-all group">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">No tienes esta ISO</span>
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: iso.color }}>
                {iso.codigo}
              </span>
            </div>

            <div className="font-black text-sm text-slate-900 mb-1">{iso.nombre}</div>
            <div className="text-xs text-slate-500 mb-3 leading-relaxed">{iso.descripcion}</div>

            <div className="space-y-1.5 mb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-3.5 h-3.5" style={{ color: iso.color }} />
                <span className="text-xs font-bold" style={{ color: iso.color }}>
                  +{iso.licitacionesExtra} licitaciones desbloqueadas
                </span>
              </div>
              <div className="text-xs text-slate-500 pl-5">{iso.beneficio}</div>
              <div className="text-sm font-black text-slate-900 pl-5">
                {fmt(iso.montoExtra)} adicionales en juego
              </div>
            </div>

            {/* Progress bar */}
            <div className="h-1.5 bg-[#E8EEE0] rounded-full mb-3 overflow-hidden">
              <div className="h-full rounded-full animate-pulse"
                   style={{ width: '70%', backgroundColor: iso.color + '80' }} />
            </div>

            <button className="w-full py-2 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all group-hover:gap-2.5"
                    style={{ backgroundColor: BRAND }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#7A0F24'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = BRAND}>
              Solicitar {iso.codigo}
              <ChevronRight className="w-3.5 h-3.5 transition-all" />
            </button>
          </div>
        ))}
      </div>

      <div className="px-6 py-3 border-t border-[#F0DDE0] bg-[#FEF7F8]">
        <p className="text-xs text-slate-400 text-center">
          Cada ISO adicional amplía tu acceso a licitaciones del Estado · Contáctanos en{' '}
          <span className="font-semibold" style={{ color: BRAND }}>contacto@icocert.pe</span>
        </p>
      </div>
    </div>
  )
}
