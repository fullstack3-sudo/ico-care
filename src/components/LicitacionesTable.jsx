import { useState } from 'react'
import { Clock, ExternalLink, ChevronDown, ChevronUp, Search } from 'lucide-react'
import { licitaciones } from '../data/mockData'

function fmtMonto(n) {
  return `S/ ${n.toLocaleString('es-PE')}`
}

function DiasChip({ dias }) {
  const cls =
    dias <= 5
      ? 'bg-red-50 dark:bg-red-500/15 text-red-500 dark:text-red-400 border-red-200 dark:border-red-500/25'
      : dias <= 10
      ? 'bg-amber-50 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-500/25'
      : 'bg-slate-100 dark:bg-slate-700/40 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700'
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-semibold ${cls}`}>
      <Clock className="w-3 h-3" />
      {dias}d
    </span>
  )
}

function ProbBadge({ prob }) {
  const cls =
    prob >= 75
      ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/25'
      : prob >= 60
      ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/25'
      : 'text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700/40 border-slate-200 dark:border-slate-700'
  return (
    <span className={`px-2.5 py-0.5 rounded-full border text-xs font-black ${cls}`}>
      {prob}%
    </span>
  )
}

function VentajaBar({ sinISO, conISO }) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <div className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full relative overflow-hidden">
          <div className="absolute left-0 top-0 h-full bg-slate-400/40 dark:bg-slate-600/60 rounded-full"
               style={{ width: `${sinISO}%` }} />
          <div className="absolute left-0 top-0 h-full bg-emerald-500 rounded-full"
               style={{ width: `${conISO}%` }} />
        </div>
        <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 min-w-[52px] text-right">
          +{conISO - sinISO} pts
        </span>
      </div>
      <div className="text-[10px] text-slate-400 mt-0.5">
        Sin ISO {sinISO} → Con ISO {conISO} / 100
      </div>
    </div>
  )
}

export default function LicitacionesTable() {
  const [expanded, setExpanded] = useState(null)
  const [search, setSearch] = useState('')

  const filtered = licitaciones.filter(
    (l) =>
      l.proceso.toLowerCase().includes(search.toLowerCase()) ||
      l.entidad.toLowerCase().includes(search.toLowerCase()) ||
      l.isoRequerida.toLowerCase().includes(search.toLowerCase()),
  )

  const totalMonto = licitaciones.reduce((s, l) => s + l.monto, 0)

  return (
    <div className="bg-white dark:bg-[#0d1829] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden transition-colors">

      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-[11px] font-semibold tracking-widest text-slate-500 uppercase">
            Radar de Licitaciones
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {licitaciones.length} procesos con ventaja certificada detectados · 1,847 analizados hoy
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar proceso, entidad o ISO..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg pl-8 pr-4 py-1.5 text-xs text-slate-700 dark:text-slate-300 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-blue-400 dark:focus:border-blue-500/50 w-64 transition-colors"
            />
          </div>

          <div className="text-right">
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">Valor total en juego</div>
            <div className="text-lg font-black text-blue-600 dark:text-blue-400">{fmtMonto(totalMonto)}</div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800/60">
              {['Proceso / Entidad', 'ISO Clave', 'Ventaja en Puntaje', 'Monto', 'Cierre', 'Prob. Victoria', ''].map(
                (h) => (
                  <th key={h}
                      className="px-5 py-3 text-left text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.map((lic, idx) => (
              <>
                <tr
                  key={lic.id}
                  onClick={() => setExpanded(expanded === lic.id ? null : lic.id)}
                  className={[
                    'border-b border-slate-100 dark:border-slate-800/40 cursor-pointer transition-colors',
                    'hover:bg-slate-50 dark:hover:bg-slate-800/25',
                    idx % 2 !== 0 ? 'bg-slate-50/60 dark:bg-slate-900/20' : '',
                    expanded === lic.id ? 'bg-blue-50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30' : '',
                  ].join(' ')}
                >
                  <td className="px-5 py-3.5">
                    <div className="font-semibold text-sm text-slate-900 dark:text-white max-w-[260px] truncate">
                      {lic.proceso}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{lic.entidad} · {lic.tipo}</div>
                  </td>

                  <td className="px-5 py-3.5">
                    <span className="text-xs font-mono bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-blue-600 dark:text-blue-300 px-2 py-0.5 rounded whitespace-nowrap">
                      {lic.isoRequerida}
                    </span>
                  </td>

                  <td className="px-5 py-3.5 min-w-[200px]">
                    <VentajaBar sinISO={lic.puntajeSinISO} conISO={lic.puntajeConISO} />
                  </td>

                  <td className="px-5 py-3.5 whitespace-nowrap">
                    <div className="font-black text-sm text-slate-900 dark:text-white">{fmtMonto(lic.monto)}</div>
                  </td>

                  <td className="px-5 py-3.5 text-center">
                    <DiasChip dias={lic.diasCierre} />
                  </td>

                  <td className="px-5 py-3.5 text-center">
                    <ProbBadge prob={lic.probVictoria} />
                  </td>

                  <td className="px-5 py-3.5 text-center">
                    {expanded === lic.id
                      ? <ChevronUp className="w-4 h-4 text-slate-400 mx-auto" />
                      : <ChevronDown className="w-4 h-4 text-slate-400 mx-auto" />}
                  </td>
                </tr>

                {expanded === lic.id && (
                  <tr key={`${lic.id}-detail`}>
                    <td colSpan={7} className="px-5 py-4 bg-slate-50 dark:bg-[#080f1f] border-b border-slate-200 dark:border-slate-800">
                      <div className="grid grid-cols-5 gap-5 items-end">
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">ID SEACE</div>
                          <div className="font-mono text-sm text-slate-700 dark:text-slate-300 font-bold">{lic.id}</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">Valor esperado</div>
                          <div className="font-black text-base text-emerald-600 dark:text-emerald-400">
                            {fmtMonto(Math.round((lic.monto * lic.probVictoria) / 100))}
                          </div>
                          <div className="text-[10px] text-slate-400 mt-0.5">monto × {lic.probVictoria}% prob.</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">Ventaja técnica</div>
                          <div className="font-black text-base text-blue-600 dark:text-blue-400">+{lic.ventajaPuntos} pts</div>
                          <div className="text-[10px] text-slate-400 mt-0.5">sobre competidores sin ISO</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">Tipo de proceso</div>
                          <div className="text-sm text-slate-700 dark:text-slate-300 font-semibold">{lic.tipo}</div>
                        </div>
                        <div className="flex justify-end">
                          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white text-xs font-bold rounded-lg transition-colors shadow-lg shadow-blue-900/20">
                            <ExternalLink className="w-3.5 h-3.5" />
                            VER EN SEACE
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-6 py-3 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center">
        <span className="text-xs text-slate-400">
          Actualizado hace 4 min · Fuente: SEACE / OSCE · plataformaseace.gob.pe
        </span>
        <button className="flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 font-semibold transition-colors">
          <ExternalLink className="w-3 h-3" />
          Exportar informe PDF
        </button>
      </div>
    </div>
  )
}
