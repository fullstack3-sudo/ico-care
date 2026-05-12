import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ReferenceLine, ResponsiveContainer,
} from 'recharts'
import { roiChartData } from '../data/mockData'
import { useTheme } from '../context/ThemeContext'

function fmtY(v) {
  if (v === 0) return 'S/ 0'
  if (v >= 1_000_000) return `S/ ${(v / 1_000_000).toFixed(1)}M`
  if (v >= 1_000) return `S/ ${(v / 1_000).toFixed(0)}K`
  return `S/ ${v}`
}

function CustomTooltip({ active, payload, label, isDark }) {
  if (!active || !payload?.length) return null
  const retorno = payload.find((p) => p.dataKey === 'retorno')?.value ?? 0
  const roi = retorno > 0 ? Math.round((retorno / 2000 - 1) * 100) : 0
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-sm shadow-xl">
      <div className="text-slate-500 dark:text-slate-400 text-xs mb-2 font-medium">Mes {label}</div>
      <div className="text-emerald-600 dark:text-emerald-400 font-black text-base">{fmtY(retorno)}</div>
      <div className="text-slate-400 text-xs mt-0.5">retorno acumulado</div>
      {roi > 0 && (
        <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-400">
          ROI: <span className="text-emerald-600 dark:text-emerald-400 font-bold">{roi.toLocaleString()}%</span>
        </div>
      )}
    </div>
  )
}

export default function ROIChart() {
  const { isDark } = useTheme()
  const gridColor = isDark ? '#1e2a3a' : '#e2e8f0'
  const tickColor = isDark ? '#475569' : '#94a3b8'

  return (
    <div className="bg-white dark:bg-[#0d1829] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 transition-colors">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h2 className="text-[11px] font-semibold tracking-widest text-slate-500 uppercase">
            Retorno de Inversión Proyectado
          </h2>
          <div className="flex items-baseline gap-3 mt-1.5">
            <span className="text-2xl font-black text-slate-900 dark:text-white">S/ 967,000</span>
            <span className="text-slate-500 text-sm">retorno a 36 meses</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] text-slate-400 dark:text-slate-600 uppercase tracking-wider">Inversión inicial</div>
          <div className="text-base font-black text-amber-500 mt-0.5">S/ 2,000</div>
          <div className="text-[10px] text-amber-500/70 mt-0.5">× 484 veces</div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5 mb-4">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-0.5 bg-emerald-500 rounded" />
          <span className="text-xs text-slate-500">Retorno acumulado</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-0.5 bg-amber-500 rounded" />
          <span className="text-xs text-slate-500">Inversión (S/ 2,000)</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={230}>
        <AreaChart data={roiChartData} margin={{ top: 10, right: 10, left: 55, bottom: 0 }}>
          <defs>
            <linearGradient id="gradRetorno" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
              <stop offset="90%" stopColor="#10b981" stopOpacity={0.02} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />

          <XAxis dataKey="mes" tick={{ fill: tickColor, fontSize: 11 }}
                 tickFormatter={(v) => (v % 6 === 0 ? `M${v}` : '')}
                 axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: tickColor, fontSize: 11 }}
                 tickFormatter={fmtY} axisLine={false} tickLine={false} />

          <Tooltip content={(props) => <CustomTooltip {...props} isDark={isDark} />} />

          <ReferenceLine y={2000} stroke="#f59e0b" strokeDasharray="5 4" strokeWidth={1.5}
                         label={{ value: 'S/ 2,000 invertidos', fill: '#b45309', fontSize: 10,
                                  position: 'insideTopLeft', dy: -8 }} />

          <Area type="monotone" dataKey="retorno" stroke="#10b981" strokeWidth={2.5}
                fill="url(#gradRetorno)" dot={false}
                activeDot={{ r: 4, fill: '#10b981', strokeWidth: 0 }} />
        </AreaChart>
      </ResponsiveContainer>

      <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-4">
        {[
          { label: 'Mes 6',  value: 'S/ 350K', sub: 'primer contrato ganado' },
          { label: 'Mes 12', value: 'S/ 650K', sub: 'retorno acumulado' },
          { label: 'Mes 36', value: 'S/ 967K', sub: 'proyección total VPG' },
        ].map(({ label, value, sub }) => (
          <div key={label} className="text-center">
            <div className="text-[10px] text-slate-400 dark:text-slate-600 uppercase tracking-wider">{label}</div>
            <div className="text-sm font-black text-emerald-600 dark:text-emerald-400 mt-0.5">{value}</div>
            <div className="text-[10px] text-slate-400 dark:text-slate-600 mt-0.5">{sub}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
