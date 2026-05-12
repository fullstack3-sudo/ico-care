import { Shield, Clock, Plus } from 'lucide-react'

const BRAND = '#9B122E'

function diasStyle(d) {
  if (d < 90)  return { text: 'text-red-500',    badge: 'bg-red-50 border-red-200 text-red-500' }
  if (d < 180) return { text: 'text-amber-600',  badge: 'bg-amber-50 border-amber-200 text-amber-600' }
  return              { text: 'text-emerald-600', badge: 'bg-emerald-50 border-emerald-200 text-emerald-600' }
}

export default function CertificadosPanel({ certificados }) {
  return (
    <div className="bg-white border border-[#E8D0D5] rounded-2xl p-5 flex flex-col gap-4">
      <div>
        <h2 className="text-[11px] font-semibold tracking-widest text-slate-500 uppercase">
          Certificados Activos
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">ISOs que generan ventaja en licitaciones</p>
      </div>

      <div className="flex flex-col gap-3 flex-1">
        {certificados.map((cert) => {
          const style = diasStyle(cert.diasRestantes)
          const barPct = Math.min(100, (cert.diasRestantes / 1095) * 100)
          return (
            <div key={cert.codigo}
                 className="bg-[#FEF7F8] border border-[#F0DDE0] rounded-xl p-4 hover:border-[#E8D0D5] transition-colors">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                       style={{ backgroundColor: cert.color + '18', border: `1px solid ${cert.color}35` }}>
                    <Shield className="w-4 h-4" style={{ color: cert.color }} />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-slate-900">{cert.codigo}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{cert.nombre}</div>
                  </div>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${style.badge}`}>
                  VIGENTE
                </span>
              </div>

              <div className="mt-3 flex items-center gap-1.5">
                <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                <span className={`text-xs font-semibold ${style.text}`}>
                  {cert.diasRestantes} días restantes
                </span>
                <span className="text-slate-400 text-xs">· vence {cert.vigencia}</span>
              </div>

              <div className="mt-2 h-1 bg-[#E8EEE0] rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500"
                     style={{ width: `${barPct}%`, backgroundColor: cert.color }} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Combined power */}
      <div className="rounded-xl p-3 border" style={{ backgroundColor: `${BRAND}0D`, borderColor: `${BRAND}25` }}>
        <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">
          Poder combinado de ISOs
        </div>
        <div className="text-sm font-bold" style={{ color: BRAND }}>
          {certificados.length} normas activas
          <span className="text-slate-500 font-normal"> · ventaja certificada habilitada</span>
        </div>
        <div className="text-xs text-slate-400 mt-0.5">
          Licitaciones con match ISO → prob. victoria hasta +89%
        </div>
      </div>

      <button className="flex items-center justify-center gap-2 py-2.5 text-white text-xs font-bold rounded-xl transition-all tracking-wider shadow-sm"
              style={{ backgroundColor: BRAND }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#7A0F24'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = BRAND}>
        <Plus className="w-3.5 h-3.5" />
        SOLICITAR NUEVA CERTIFICACIÓN
      </button>
    </div>
  )
}
