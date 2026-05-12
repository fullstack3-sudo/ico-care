import { useState, useRef, useEffect } from 'react'
import { HelpCircle, X } from 'lucide-react'

const BRAND = '#9B122E'

export default function InfoTooltip({ title, text, position = 'right' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [open])

  const posClass = position === 'left'
    ? 'right-6 top-0'
    : position === 'bottom'
    ? 'left-0 top-6'
    : 'left-6 top-0'

  return (
    <div ref={ref} className="relative inline-flex items-center">
      <button
        onClick={() => setOpen(!open)}
        className="w-4 h-4 rounded-full inline-flex items-center justify-center transition-colors text-slate-400 hover:text-[#9B122E]"
        title="¿Qué significa esto?"
      >
        <HelpCircle className="w-4 h-4" />
      </button>

      {open && (
        <div className={`absolute ${posClass} z-50 w-64 bg-white border border-[#E8D0D5] rounded-xl p-3.5 shadow-xl`}
             style={{ borderLeft: `3px solid ${BRAND}` }}>
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <div className="text-xs font-black text-slate-800 leading-tight">{title}</div>
            <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-600 shrink-0 mt-0.5">
              <X className="w-3 h-3" />
            </button>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">{text}</p>
        </div>
      )}
    </div>
  )
}
