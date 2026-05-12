import { Shield, LogOut, ChevronDown, Pencil, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const BRAND = '#9B122E'

export default function Header({ onEditProfile }) {
  const { user, logout } = useAuth()
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <header className="border-b border-[#E8D0D5] bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-[1400px] mx-auto px-6 py-3 flex items-center justify-between gap-6">

        {/* Logo ICO-CARE */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-md"
               style={{ background: `linear-gradient(135deg, ${BRAND}, #5a0a1a)`, boxShadow: `0 4px 12px ${BRAND}40` }}>
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-[9px] font-black tracking-[0.2em] text-slate-400 uppercase leading-none">ICOCERT</div>
            <div className="flex items-center gap-1 leading-none mt-0.5">
              <span className="text-sm font-black tracking-wide" style={{ color: BRAND }}>ICO</span>
              <span className="text-sm font-black tracking-wide text-slate-700">-CARE</span>
              <span className="text-[9px] font-black px-1 py-0.5 rounded text-white flex items-center gap-0.5"
                    style={{ background: `linear-gradient(135deg, ${BRAND}, #5a0a1a)` }}>
                <Sparkles className="w-2 h-2" />IA
              </span>
            </div>
          </div>
        </div>

        {/* Ticker */}
        <div className="flex-1 overflow-hidden">
          <div className="flex items-center gap-2 text-xs">
            <span className="shrink-0 font-bold px-2 py-0.5 rounded text-[10px] tracking-wider text-white"
                  style={{ backgroundColor: BRAND }}>SEACE</span>
            <span className="text-slate-500 truncate">
              1,847 procesos analizados hoy · 12 matches detectados · Actualización: hace 4 min
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1.5 rounded-full px-3 py-1 border"
               style={{ backgroundColor: '#9B122E10', borderColor: '#9B122E30' }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse block" style={{ backgroundColor: BRAND }} />
            <span className="text-[11px] font-bold tracking-wider" style={{ color: BRAND }}>EN VIVO</span>
          </div>

          {/* Profile dropdown */}
          {user && (
            <div className="relative">
              <button onClick={() => setProfileOpen(!profileOpen)}
                      className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border border-[#E8D0D5] bg-[#FEF7F8] hover:bg-[#F5D5DC] transition-colors">
                <div className="w-6 h-6 rounded-lg flex items-center justify-center text-white text-[10px] font-black"
                     style={{ backgroundColor: BRAND }}>
                  {user.razonSocial.charAt(0)}
                </div>
                <div className="text-left hidden sm:block">
                  <div className="text-xs font-bold text-slate-700 max-w-[110px] truncate">{user.razonSocial}</div>
                  <div className="text-[10px] text-slate-400">{user.ruc}</div>
                </div>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-[#E8D0D5] rounded-2xl shadow-xl z-50 overflow-hidden">
                  {/* Mini profile */}
                  <div className="p-4 border-b border-[#F0DDE0]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-black shrink-0"
                           style={{ backgroundColor: BRAND }}>
                        {user.razonSocial.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-slate-900 truncate">{user.razonSocial}</div>
                        <div className="text-xs text-slate-500">{user.rubro}</div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-3">
                      {user.certificados.map((c) => (
                        <span key={c.codigo} className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                              style={{ backgroundColor: c.color + '18', color: c.color }}>
                          {c.codigo}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Edit profile */}
                  <button onClick={() => { onEditProfile(); setProfileOpen(false) }}
                          className="w-full flex items-center gap-2 px-4 py-3 text-sm text-slate-700 hover:bg-[#FEF7F8] transition-colors font-semibold">
                    <Pencil className="w-4 h-4 text-slate-400" />
                    Editar perfil de empresa
                  </button>

                  <button onClick={() => { logout(); setProfileOpen(false) }}
                          className="w-full flex items-center gap-2 px-4 py-3 text-sm font-semibold border-t border-[#F0DDE0] transition-colors"
                          style={{ color: BRAND }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FEF2F4'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                    <LogOut className="w-4 h-4" />
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
