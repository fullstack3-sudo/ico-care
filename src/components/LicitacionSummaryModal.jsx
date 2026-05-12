import { X, Sparkles, CheckCircle2, FileText, AlertCircle, ExternalLink, TrendingUp, Target } from 'lucide-react'

const BRAND = '#9B122E'

function RecomBadge({ rec }) {
  const cfg = {
    POSTULAR: { cls: 'bg-emerald-50 text-emerald-700 border-emerald-200', label: '✓ Recomendado postular' },
    EVALUAR:  { cls: 'bg-amber-50 text-amber-700 border-amber-200',       label: '⚠ Evaluar antes de postular' },
    OMITIR:   { cls: 'bg-red-50 text-red-700 border-red-200',             label: '✗ No recomendado' },
  }
  const { cls, label } = cfg[rec] ?? cfg.EVALUAR
  return (
    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${cls}`}>{label}</span>
  )
}

export default function LicitacionSummaryModal({ lic, onClose }) {
  if (!lic) return null
  const s = lic.summaryIA

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
         style={{ backgroundColor: 'rgba(26,10,16,0.5)', backdropFilter: 'blur(4px)' }}>
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-[#E8D0D5]">

        {/* Header */}
        <div className="px-6 py-4 border-b border-[#F0DDE0] flex items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-white text-xs font-bold"
                 style={{ background: `linear-gradient(135deg, ${BRAND}, #5a0a1a)` }}>
              <Sparkles className="w-3 h-3" />
              Análisis ICO-CARE
            </div>
            <RecomBadge rec={s.recomendacion} />
          </div>
          <button onClick={onClose}
                  className="w-7 h-7 rounded-full flex items-center justify-center bg-[#FEF7F8] text-slate-500 hover:bg-[#F5D5DC] transition-colors shrink-0 border border-[#E8D0D5]">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">

          {/* Licitación title */}
          <div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">
              {lic.id} · {lic.entidad} · {lic.tipo}
            </div>
            <h2 className="text-lg font-black text-slate-900 leading-snug">{lic.proceso}</h2>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-2xl font-black" style={{ color: BRAND }}>
                S/ {lic.monto.toLocaleString('es-PE')}
              </span>
              <span className="text-slate-300">·</span>
              <span className="text-sm text-slate-500">{lic.diasCierre} días para cerrar</span>
              <span className="text-sm font-bold text-emerald-600">
                Prob. {lic.probVictoria}%
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="bg-[#F5F9EF] border border-[#E0E8D4] rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-slate-500" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Descripción del proyecto</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{s.descripcion}</p>
            <p className="text-xs text-slate-400 mt-1">{s.alcance}</p>
          </div>

          {/* Why you qualify */}
          <div className="border border-emerald-200 bg-emerald-50 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                Por qué tu empresa califica
              </span>
            </div>
            <p className="text-sm text-emerald-800 leading-relaxed">{s.porQueCalificas}</p>
          </div>

          {/* Two columns: requirements + documents */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-4 h-4" style={{ color: BRAND }} />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Requisitos clave</span>
              </div>
              <ul className="space-y-1.5">
                {s.requisitos.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                    <span className="w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-black text-white mt-0.5 shrink-0"
                          style={{ backgroundColor: BRAND }}>{i + 1}</span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-4 h-4" style={{ color: BRAND }} />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Documentos a presentar</span>
              </div>
              <ul className="space-y-1.5">
                {s.documentos.map((d, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: BRAND }} />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Score breakdown */}
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
              Distribución del puntaje técnico
            </div>
            <div className="space-y-2">
              {s.breakdown.map((b, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">{b.label}</span>
                    <span className="font-bold text-slate-800">{b.pts} pts</span>
                  </div>
                  <div className="h-2 bg-[#E8EEE0] rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all"
                         style={{
                           width: `${b.pts}%`,
                           backgroundColor: i === 0 ? BRAND : i === 1 ? '#7A0F24' : '#10b981'
                         }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#F0DDE0] flex items-center justify-between gap-3 bg-[#FEF7F8]">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Sparkles className="w-3 h-3" />
            Resumen generado por ICO-CARE · Fuente: SEACE
          </div>
          <button className="flex items-center gap-2 px-4 py-2 text-white text-sm font-bold rounded-xl transition-colors shadow-sm"
                  style={{ backgroundColor: BRAND }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#7A0F24'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = BRAND}>
            <ExternalLink className="w-3.5 h-3.5" />
            Ver bases en SEACE
          </button>
        </div>
      </div>
    </div>
  )
}
