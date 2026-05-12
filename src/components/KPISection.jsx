import { ArrowUpRight, DollarSign, TrendingUp } from 'lucide-react'
import InfoTooltip from './InfoTooltip'

const BRAND = '#9B122E'

function scoreColor(pct) {
  if (pct < 0.4) return '#ef4444'
  if (pct < 0.65) return '#f59e0b'
  if (pct < 0.8) return BRAND
  return '#6B0D1F'
}

function ScoreGauge({ score, max = 1000 }) {
  const pct = score / max
  const color = scoreColor(pct)
  const cx = 100, cy = 98, r = 76
  const arcLen = Math.PI * r
  const tickAngles = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.PI * (1 - t))
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 200 108" className="w-full max-w-[220px]">
        {[{ p:0.4,c:'#ef444422'},{p:0.65,c:'#f59e0b22'},{p:0.8,c:`${BRAND}22`},{p:1,c:'#6B0D1F22'}].map(({p,c},i)=>(
          <path key={i} d={`M ${cx-r} ${cy} A ${r} ${r} 0 0 0 ${cx+r} ${cy}`} fill="none" stroke={c} strokeWidth="14" strokeLinecap="butt" strokeDasharray={`${arcLen*p} ${arcLen}`}/>
        ))}
        <path d={`M ${cx-r} ${cy} A ${r} ${r} 0 0 0 ${cx+r} ${cy}`} fill="none" stroke="var(--gauge-track)" strokeWidth="11" strokeLinecap="round"/>
        <path d={`M ${cx-r} ${cy} A ${r} ${r} 0 0 0 ${cx+r} ${cy}`} fill="none" stroke={color} strokeWidth="11" strokeLinecap="round" strokeDasharray={`${arcLen*pct} ${arcLen}`} style={{filter:`drop-shadow(0 0 7px ${color}99)`}}/>
        {tickAngles.map((a,i)=>{
          const x1=cx+(r-7)*Math.cos(a),y1=cy-(r-7)*Math.sin(a),x2=cx+(r+1)*Math.cos(a),y2=cy-(r+1)*Math.sin(a)
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--gauge-tick)" strokeWidth="1.5"/>
        })}
        <text x={cx} y={cy-20} textAnchor="middle" fill="var(--gauge-text)" fontSize="32" fontWeight="800" fontFamily="Inter, sans-serif">{score}</text>
        <text x={cx} y={cy-4} textAnchor="middle" fill="var(--gauge-text-muted)" fontSize="10" fontFamily="Inter, sans-serif">/ {max} puntos</text>
        <text x={cx-r-2} y={cy+16} textAnchor="middle" fill="var(--gauge-text-muted)" fontSize="9" fontFamily="Inter, sans-serif">0</text>
        <text x={cx+r+2} y={cy+16} textAnchor="middle" fill="var(--gauge-text-muted)" fontSize="9" fontFamily="Inter, sans-serif">1K</text>
      </svg>
    </div>
  )
}

function fmt(n) {
  if (n >= 1_000_000) return `S/ ${(n/1_000_000).toFixed(2)}M`
  return `S/ ${(n/1_000).toFixed(0)}K`
}

const card = 'rounded-2xl p-5 border transition-colors bg-white border-[#E8D0D5]'
const divider = 'mt-5 space-y-2.5 pt-4 border-t border-[#F0DDE0]'

export default function KPISection({ user, kpi }) {
  const delta = user.scorePoder - user.scoreAnterior
  const potencialAnual = Math.round(kpi.dineroEnJuego * 0.20)
  const totalIsosInversion = user.certificados.length * 2000

  return (
    <div className="grid grid-cols-3 gap-5">

      {/* Card 1 — Score */}
      <div className={`${card} flex flex-col`}>
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-semibold tracking-widest text-slate-500 uppercase">
              Score de Poder
            </span>
            <InfoTooltip
              title="Score de Poder de Licitación"
              text="Índice de 0 a 1000 que mide tu capacidad competitiva en procesos del Estado. Considera: ISOs vigentes (40%), historial de procesos (30%), diversidad de certificaciones (20%) y cobertura geográfica (10%). Se actualiza mensualmente."
            />
          </div>
          <span className="flex items-center gap-0.5 text-xs font-bold" style={{ color: '#10b981' }}>
            <ArrowUpRight className="w-3.5 h-3.5" />+{delta} pts
          </span>
        </div>
        <ScoreGauge score={user.scorePoder} />
        <div className="mt-1 grid grid-cols-4 text-center gap-1">
          {[
            { label: 'Bajo',  color: 'bg-red-500' },
            { label: 'Medio', color: 'bg-amber-500' },
            { label: 'Alto',  color: 'bg-[#9B122E]' },
            { label: 'Elite', color: 'bg-[#6B0D1F]' },
          ].map(({ label, color }) => (
            <div key={label}>
              <div className="text-[10px] text-slate-400 mb-1">{label}</div>
              <div className={`h-1 rounded-full ${color} opacity-60`}/>
            </div>
          ))}
        </div>
      </div>

      {/* Card 2 — Dinero en Juego */}
      <div className={`${card} flex flex-col justify-between`}>
        <div className="flex items-center gap-1.5 mb-4">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{backgroundColor:BRAND+'20'}}>
            <DollarSign className="w-4 h-4" style={{color:BRAND}}/>
          </div>
          <span className="text-[11px] font-semibold tracking-widest text-slate-500 uppercase">Dinero en Juego</span>
          <InfoTooltip
            title="Dinero en Juego"
            text="Suma total del valor referencial de todas las licitaciones activas donde tu empresa tiene al menos una ISO que otorga ventaja técnica. Se actualiza en tiempo real con datos de SEACE / OSCE."
          />
        </div>
        <div>
          <div className="text-[42px] font-black text-slate-900 leading-none tracking-tight">
            S/ {(kpi.dineroEnJuego/1_000_000).toFixed(2)}<span className="text-2xl text-slate-400">M</span>
          </div>
          <div className="text-sm text-slate-500 mt-1">en licitaciones con match para tu empresa</div>
        </div>
        <div className={divider}>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Procesos activos</span>
            <span className="font-bold text-slate-900">{kpi.procesosActivos}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Nuevos hoy</span>
            <span className="font-bold" style={{ color: BRAND }}>+{kpi.procesosNuevosHoy}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">ISOs activas</span>
            <span className="font-bold text-slate-900">{user.certificados.length}</span>
          </div>
        </div>
      </div>

      {/* Card 3 — Potencial Anual */}
      <div className={`${card} flex flex-col justify-between`}>
        <div className="flex items-center gap-1.5 mb-4">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#10b98120' }}>
            <TrendingUp className="w-4 h-4 text-emerald-600"/>
          </div>
          <span className="text-[11px] font-semibold tracking-widest text-slate-500 uppercase">Potencial Anual</span>
          <InfoTooltip
            title="Potencial Anual (proyección 20%)"
            text="Proyección realista de lo que tu empresa puede ganar en los próximos 12 meses. Calculado capturando el 20% de las licitaciones donde tienes ventaja técnica — tasa de éxito típica para medianas empresas que licitan por primera vez con certificación ISO."
            position="left"
          />
        </div>
        <div>
          <div className="text-[42px] font-black text-slate-900 leading-none tracking-tight">
            {fmt(potencialAnual)}
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm text-slate-500">proyección anual (20% captura)</span>
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <div className="h-2 flex-1 bg-[#E8EEE0] rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{width:'20%'}}/>
            </div>
            <span className="text-xs font-black text-emerald-600">20%</span>
          </div>
        </div>
        <div className={divider}>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Inversión ISOs</span>
            <span className="font-bold text-slate-900">S/ {totalIsosInversion.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">ROI proyectado</span>
            <span className="font-bold text-emerald-600">
              {Math.round((potencialAnual/totalIsosInversion-1)*100).toLocaleString()}%
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Horizonte</span>
            <span className="text-slate-400 font-medium">12 meses · renovación anual</span>
          </div>
        </div>
      </div>
    </div>
  )
}
