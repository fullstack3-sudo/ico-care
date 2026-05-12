import { useState } from 'react'
import { Clock, ExternalLink, Search, Flame, AlertTriangle, CheckCircle, Filter, Sparkles } from 'lucide-react'
import { licitaciones } from '../data/mockData'
import LicitacionSummaryModal from './LicitacionSummaryModal'

const BRAND = '#9B122E'

function fmt(n) {
  if (n >= 1_000_000) return `S/ ${(n / 1_000_000).toFixed(2)}M`
  return `S/ ${(n / 1_000).toFixed(0)}K`
}

function urgencyConfig(dias) {
  if (dias <= 5)  return { label: 'URGENTE', icon: Flame,         bg: 'bg-red-50',    border: 'border-red-400',   text: 'text-red-600',   badge: 'bg-red-100 text-red-600' }
  if (dias <= 12) return { label: 'PRONTO',  icon: AlertTriangle, bg: 'bg-amber-50',  border: 'border-amber-400', text: 'text-amber-600', badge: 'bg-amber-100 text-amber-600' }
  return               { label: 'ACTIVO',  icon: CheckCircle,   bg: 'bg-[#F5F9EF]', border: 'border-emerald-400', text: 'text-emerald-600', badge: 'bg-emerald-50 text-emerald-600' }
}

function probColor(p) {
  if (p >= 75) return { bar: '#10b981', text: 'text-emerald-600' }
  if (p >= 60) return { bar: BRAND,     text: 'text-[#9B122E]' }
  return              { bar: '#94a3b8', text: 'text-slate-500' }
}

function LicitacionCard({ lic, onSummary }) {
  const urg = urgencyConfig(lic.diasCierre)
  const prob = probColor(lic.probVictoria)
  const UrgIcon = urg.icon
  const ventaja = lic.puntajeConISO - lic.puntajeSinISO

  return (
    <div className={`rounded-2xl border-l-4 border border-[#E8D0D5] ${urg.border} ${urg.bg} overflow-hidden flex flex-col transition-all hover:shadow-md hover:-translate-y-0.5 group`}>

      {/* Top: urgency + days + monto */}
      <div className="px-4 pt-4 pb-3 flex items-start justify-between gap-2">
        <div>
          <div className={`inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-full ${urg.badge}`}>
            <UrgIcon className="w-2.5 h-2.5" />
            {urg.label}
          </div>
          <div className="flex items-center gap-1 mt-1.5">
            <Clock className={`w-3 h-3 ${urg.text}`} />
            <span className={`text-sm font-black ${urg.text}`}>{lic.diasCierre} días</span>
            <span className="text-slate-400 text-xs">para cerrar</span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-[10px] text-slate-400 uppercase tracking-wider">Monto ref.</div>
          <div className="text-lg font-black text-slate-900 leading-tight">{fmt(lic.monto)}</div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#F0DDE0] mx-4" />

      {/* Middle: process + entity */}
      <div className="px-4 py-3 flex-1">
        <div className="font-bold text-sm text-slate-800 line-clamp-2 leading-snug">
          {lic.proceso}
        </div>
        <div className="text-xs text-slate-500 mt-1">{lic.entidad} · {lic.tipo}</div>

        {/* ISO badge */}
        <div className="mt-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-lg"
                style={{ backgroundColor: lic.isoColor + '15', color: lic.isoColor, border: `1px solid ${lic.isoColor}30` }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: lic.isoColor }} />
            {lic.isoRequerida}
          </span>
        </div>
      </div>

      {/* Bottom: advantage + probability */}
      <div className="px-4 pb-4 space-y-2.5">
        {/* Ventaja bar */}
        <div>
          <div className="flex justify-between text-[10px] mb-1">
            <span className="text-slate-500">Ventaja de puntaje</span>
            <span className="font-black text-emerald-600">+{ventaja} pts</span>
          </div>
          <div className="h-2 bg-[#E8EEE0] rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all"
                 style={{ width: `${lic.puntajeSinISO}%`, backgroundColor: '#94a3b8', opacity: 0.4 }} />
            <div className="h-full rounded-full -mt-2 transition-all"
                 style={{ width: `${lic.puntajeConISO}%`, backgroundColor: lic.isoColor }} />
          </div>
          <div className="flex justify-between text-[10px] mt-0.5 text-slate-400">
            <span>Sin ISO: {lic.puntajeSinISO}/100</span>
            <span>Con ISO: {lic.puntajeConISO}/100</span>
          </div>
        </div>

        {/* Probability + CTA */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 relative">
              <svg viewBox="0 0 32 32" className="w-full h-full -rotate-90">
                <circle cx="16" cy="16" r="12" fill="none" stroke="#E8EEE0" strokeWidth="4" />
                <circle cx="16" cy="16" r="12" fill="none" stroke={prob.bar} strokeWidth="4"
                        strokeDasharray={`${75.4 * lic.probVictoria / 100} 75.4`} strokeLinecap="round" />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-[9px] font-black"
                    style={{ color: prob.bar }}>{lic.probVictoria}%</span>
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Prob. victoria</div>
              <div className={`text-xs font-bold ${prob.text}`}>{
                lic.probVictoria >= 75 ? 'Alta' : lic.probVictoria >= 60 ? 'Media' : 'Moderada'
              }</div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button onClick={onSummary}
                    className="flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-bold rounded-lg transition-colors border"
                    style={{ borderColor: `${BRAND}40`, backgroundColor: `${BRAND}08`, color: BRAND }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = `${BRAND}15`}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = `${BRAND}08`}>
              <Sparkles className="w-3 h-3" />
              Resumen IA
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-white text-[11px] font-bold rounded-lg transition-colors shadow-sm group-hover:shadow-md"
                    style={{ backgroundColor: BRAND }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#7A0F24'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = BRAND}>
              <ExternalLink className="w-3 h-3" />
              VER BASES
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

const FILTROS = [
  { key: 'todos',  label: 'Todos' },
  { key: 'alta',   label: '🔴 Urgentes' },
  { key: 'media',  label: '🟡 Próximos' },
  { key: 'normal', label: '🟢 Activos' },
]

export default function LicitacionesRadar({ user }) {
  const [filtro, setFiltro] = useState('todos')
  const [search, setSearch] = useState('')
  const [selectedLic, setSelectedLic] = useState(null)

  const filtered = licitaciones.filter((l) => {
    const matchFiltro = filtro === 'todos' || l.urgencia === filtro
    const matchSearch = !search ||
      l.proceso.toLowerCase().includes(search.toLowerCase()) ||
      l.entidad.toLowerCase().includes(search.toLowerCase()) ||
      l.isoRequerida.toLowerCase().includes(search.toLowerCase())
    return matchFiltro && matchSearch
  })

  const totalMonto = licitaciones.reduce((s, l) => s + l.monto, 0)

  return (
    <div className="bg-white border border-[#E8D0D5] rounded-2xl overflow-hidden">

      {/* Header */}
      <div className="px-6 py-4 border-b border-[#F0DDE0]">
        <div className="flex items-center justify-between gap-4 flex-wrap mb-3">
          <div>
            <h2 className="text-[11px] font-semibold tracking-widest text-slate-500 uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse inline-block" style={{ backgroundColor: BRAND }} />
              Radar de Licitaciones — En Vivo
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {licitaciones.length} procesos con ventaja certificada · 1,847 analizados hoy
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)}
                     placeholder="Buscar proceso o ISO..."
                     className="bg-[#FEF7F8] border border-[#E8D0D5] rounded-lg pl-8 pr-4 py-1.5 text-xs text-slate-700 placeholder-slate-400 focus:outline-none w-52 transition-colors"
                     style={{ '--tw-ring-color': BRAND }}
                     onFocus={(e) => { e.target.style.borderColor = BRAND }}
                     onBlur={(e) => { e.target.style.borderColor = '#E8D0D5' }} />
            </div>
            <div className="text-right">
              <div className="text-[10px] text-slate-400 uppercase tracking-wider">Total en juego</div>
              <div className="text-base font-black" style={{ color: BRAND }}>{fmt(totalMonto)}</div>
            </div>
          </div>
        </div>

        {/* Filter pills */}
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          {FILTROS.map(({ key, label }) => (
            <button key={key} onClick={() => setFiltro(key)}
                    className={`text-[11px] font-semibold px-3 py-1 rounded-full border transition-all ${
                      filtro === key
                        ? 'text-white border-[#9B122E]'
                        : 'bg-[#FEF7F8] text-slate-500 border-[#E8D0D5] hover:border-[#9B122E]'
                    }`}
                    style={filtro === key ? { backgroundColor: BRAND } : {}}>
              {label}
            </button>
          ))}
          <span className="ml-auto text-xs text-slate-400 font-medium">{filtered.length} resultado{filtered.length !== 1 ? 's' : ''}</span>
        </div>
      </div>

      {/* Cards grid */}
      <div className="p-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-3 py-12 text-center text-slate-400 text-sm">
            No se encontraron licitaciones para este filtro.
          </div>
        ) : (
          filtered.map((lic) => (
            <LicitacionCard key={lic.id} lic={lic} onSummary={() => setSelectedLic(lic)} />
          ))
        )}
      </div>

      {/* Footer */}
      <div className="px-6 py-3 border-t border-[#F0DDE0] flex justify-between items-center">
        <span className="text-xs text-slate-400">
          Actualizado hace 4 min · Fuente: SEACE / OSCE
        </span>
        <button className="flex items-center gap-1.5 text-xs font-semibold transition-colors" style={{ color: BRAND }}>
          <ExternalLink className="w-3 h-3" />
          Exportar PDF
        </button>
      </div>

      <LicitacionSummaryModal lic={selectedLic} onClose={() => setSelectedLic(null)} />
    </div>
  )
}
