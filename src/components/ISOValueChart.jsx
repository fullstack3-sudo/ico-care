import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts'
import { isoValueData } from '../data/mockData'
import { TrendingUp } from 'lucide-react'

const BRAND = '#9B122E'

function fmt(n) {
  if (n >= 1_000_000) return `S/ ${(n / 1_000_000).toFixed(1)}M`
  return `S/ ${(n / 1_000).toFixed(0)}K`
}

function roi(iso) {
  return Math.round(((iso.esperado - iso.inversion) / iso.inversion) * 100).toLocaleString()
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  const iso = isoValueData.find((d) => d.iso === label)
  return (
    <div className="bg-white border border-[#E8D0D5] rounded-xl p-3 shadow-xl text-sm">
      <div className="font-bold text-slate-800 mb-1">{label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2 text-xs">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.fill }} />
          <span className="text-slate-500">{p.name}:</span>
          <span className="font-bold" style={{ color: p.fill }}>{fmt(p.value)}</span>
        </div>
      ))}
      {iso && (
        <div className="mt-2 pt-2 border-t border-[#F0DDE0] text-xs text-slate-500">
          ROI anual: <span className="font-black text-emerald-600">{roi(iso)}%</span>
          {' '}· {iso.procesos} proceso{iso.procesos > 1 ? 's' : ''} con match
        </div>
      )}
    </div>
  )
}

export default function ISOValueChart({ user }) {
  const gridColor = '#E0E8D4'
  const tickColor = '#8E9E7A'

  const userISOCodes = user?.certificados?.map((c) => c.codigo) ?? []
  const data = isoValueData.filter((d) => userISOCodes.some((c) => c.startsWith(d.iso.split(':')[0].trim())))

  const totalEsperado = data.reduce((s, d) => s + d.esperado, 0)
  const totalEnJuego  = data.reduce((s, d) => s + d.enJuego, 0)
  const totalInversion = data.length * 2000

  return (
    <div className="bg-white border border-[#E8D0D5] rounded-2xl p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-1">
        <div>
          <h2 className="text-[11px] font-semibold tracking-widest text-slate-500 uppercase">
            Retorno Anual por ISO · Horizonte 12 meses
          </h2>
          <div className="flex items-baseline gap-3 mt-1.5">
            <span className="text-2xl font-black text-slate-900">{fmt(totalEsperado)}</span>
            <span className="text-slate-500 text-sm">valor esperado acumulado</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] text-slate-400 uppercase tracking-wider">Inversión ISOs</div>
          <div className="text-base font-black text-amber-600">S/ {totalInversion.toLocaleString()}</div>
          <div className="text-[10px] text-amber-500 mt-0.5">
            ×{Math.round(totalEsperado / totalInversion).toLocaleString()} retorno
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5 mb-4 mt-3">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-2.5 rounded-sm bg-[#E8CDD5]" />
          <span className="text-xs text-slate-500">En juego (total licitaciones)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-2.5 rounded-sm bg-emerald-500" />
          <span className="text-xs text-slate-500">Valor esperado (con probabilidad)</span>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 5, right: 20, left: 55, bottom: 0 }} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis dataKey="iso" tick={{ fill: tickColor, fontSize: 11, fontWeight: 600 }}
                 axisLine={false} tickLine={false} />
          <YAxis tickFormatter={fmt} tick={{ fill: tickColor, fontSize: 11 }}
                 axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />

          <Bar dataKey="enJuego" name="En juego" radius={[4, 4, 0, 0]} maxBarSize={60}>
            {data.map((entry) => (
              <Cell key={entry.iso} fill="#E8CDD5" />
            ))}
          </Bar>

          <Bar dataKey="esperado" name="Valor esperado" radius={[4, 4, 0, 0]} maxBarSize={60}>
            {data.map((entry) => (
              <Cell key={entry.iso} fill={entry.color} fillOpacity={0.9} />
            ))}
            <LabelList dataKey="esperado" position="top" formatter={fmt}
                       style={{ fill: tickColor, fontSize: 10, fontWeight: 700 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* ISO cards */}
      <div className="mt-4 pt-4 border-t border-[#F0DDE0] grid gap-3"
           style={{ gridTemplateColumns: `repeat(${data.length}, 1fr)` }}>
        {data.map((iso) => (
          <div key={iso.iso}
               className="rounded-xl p-3 border"
               style={{ backgroundColor: iso.color + '10', borderColor: iso.color + '30' }}>
            <div className="flex items-center gap-1.5 mb-1">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: iso.color }} />
              <span className="text-xs font-black text-slate-700">{iso.iso}</span>
            </div>
            <div className="text-[10px] text-slate-500 mb-2">{iso.procesos} proceso{iso.procesos > 1 ? 's' : ''} · {iso.nombre}</div>
            <div className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3" style={{ color: iso.color }} />
              <span className="text-xs font-black" style={{ color: iso.color }}>
                ROI {roi(iso)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
