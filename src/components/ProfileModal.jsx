import { useState } from 'react'
import { X, Save, Upload, FileText, Trash2, Building2, User, Phone, Globe, Users, Calendar, MapPin, Briefcase } from 'lucide-react'

const BRAND = '#9B122E'

function Field({ label, value, onChange, type = 'text', placeholder, multiline }) {
  const cls = "w-full px-3 py-2.5 bg-[#FEF7F8] border border-[#E8D0D5] rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#9B122E] transition-colors"
  return (
    <div>
      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">{label}</label>
      {multiline
        ? <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={3} className={cls} />
        : <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={cls} />
      }
    </div>
  )
}

const DOC_ICONS = { pdf: '📄', docx: '📝', xlsx: '📊', png: '🖼', jpg: '🖼' }

export default function ProfileModal({ user, onClose, onSave }) {
  const [form, setForm] = useState({ ...user })
  const [activeTab, setActiveTab] = useState('empresa')
  const [dragOver, setDragOver] = useState(false)

  function set(key) { return (val) => setForm((f) => ({ ...f, [key]: val })) }

  function handleSave() {
    onSave(form)
    onClose()
  }

  function removeDoc(nombre) {
    setForm((f) => ({ ...f, documentos: f.documentos.filter((d) => d.nombre !== nombre) }))
  }

  function simulateUpload(e) {
    const files = Array.from(e.target.files || [])
    const newDocs = files.map((f) => ({
      nombre: f.name,
      tipo: f.name.split('.').pop().toLowerCase(),
      size: `${(f.size / 1024 / 1024).toFixed(1)} MB`,
      fecha: new Date().toISOString().split('T')[0],
    }))
    setForm((f) => ({ ...f, documentos: [...(f.documentos || []), ...newDocs] }))
  }

  const tabs = [
    { key: 'empresa',    label: 'Empresa',    icon: Building2 },
    { key: 'contacto',   label: 'Contacto',   icon: User },
    { key: 'documentos', label: 'Documentos', icon: FileText },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
         style={{ backgroundColor: 'rgba(26,10,16,0.5)', backdropFilter: 'blur(4px)' }}>
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-[#E8D0D5] flex flex-col max-h-[90vh]">

        {/* Header */}
        <div className="px-6 py-4 border-b border-[#F0DDE0] flex items-center justify-between shrink-0">
          <div>
            <h2 className="font-black text-slate-900">Perfil de Empresa</h2>
            <p className="text-xs text-slate-500 mt-0.5">Esta información mejora el filtrado de licitaciones</p>
          </div>
          <button onClick={onClose}
                  className="w-8 h-8 rounded-full flex items-center justify-center bg-[#FEF7F8] border border-[#E8D0D5] text-slate-500 hover:bg-[#F5D5DC] transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#F0DDE0] shrink-0">
          {tabs.map(({ key, label, icon: Icon }) => (
            <button key={key} onClick={() => setActiveTab(key)}
                    className={`flex items-center gap-1.5 px-5 py-3 text-xs font-bold border-b-2 transition-colors ${
                      activeTab === key
                        ? 'border-[#9B122E] text-[#9B122E]'
                        : 'border-transparent text-slate-500 hover:text-slate-700'
                    }`}>
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">

          {activeTab === 'empresa' && (
            <div className="space-y-4">
              <Field label="Razón Social" value={form.razonSocial} onChange={set('razonSocial')} placeholder="EMPRESA SAC" />
              <div className="grid grid-cols-2 gap-4">
                <Field label="RUC" value={form.ruc} onChange={() => {}} placeholder="20XXXXXXXXX" />
                <Field label="CIIU" value={form.ciiu} onChange={set('ciiu')} placeholder="4100" />
              </div>
              <Field label="Rubro / Sector" value={form.rubro} onChange={set('rubro')} placeholder="Construcción e Infraestructura" />
              <div className="grid grid-cols-2 gap-4">
                <Field label="Región" value={form.region} onChange={set('region')} placeholder="Lima Metropolitana" />
                <Field label="N° Empleados" value={form.empleados} onChange={set('empleados')} placeholder="48" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Año de fundación" value={form.aniofundacion} onChange={set('aniofundacion')} placeholder="2010" />
                <Field label="Sitio web" value={form.web} onChange={set('web')} placeholder="www.empresa.pe" />
              </div>
              <Field label="Descripción de la empresa" value={form.descripcion} onChange={set('descripcion')}
                     placeholder="Breve descripción de la empresa y especialidades..." multiline />
            </div>
          )}

          {activeTab === 'contacto' && (
            <div className="space-y-4">
              <Field label="Nombre del gerente / representante" value={form.gerente} onChange={set('gerente')} placeholder="Nombre completo" />
              <Field label="Cargo" value={form.cargo} onChange={set('cargo')} placeholder="Gerente General" />
              <Field label="Correo electrónico" value={form.email} onChange={set('email')} type="email" placeholder="contacto@empresa.pe" />
              <Field label="Teléfono / WhatsApp" value={form.telefono} onChange={set('telefono')} placeholder="+51 999 000 000" />
            </div>
          )}

          {activeTab === 'documentos' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-500 leading-relaxed">
                Sube tu brochure y documentos de respaldo. ICO-CARE los usa para filtrar licitaciones
                donde tu experiencia documental encaje con los requisitos de las bases.
              </p>

              {/* Upload area */}
              <label
                className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${
                  dragOver
                    ? 'border-[#9B122E] bg-[#FEF2F4]'
                    : 'border-[#E8D0D5] bg-[#FEF7F8] hover:border-[#9B122E]'
                }`}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => { e.preventDefault(); setDragOver(false); simulateUpload({ target: { files: e.dataTransfer.files } }) }}
              >
                <input type="file" multiple className="hidden" onChange={simulateUpload}
                       accept=".pdf,.docx,.doc,.xlsx,.png,.jpg" />
                <Upload className="w-6 h-6 text-slate-400 mb-2" />
                <span className="text-sm font-semibold text-slate-500">Arrastra o haz clic para subir</span>
                <span className="text-xs text-slate-400 mt-1">PDF, DOCX, XLSX, PNG — máx. 10 MB c/u</span>
              </label>

              {/* Document list */}
              {(form.documentos || []).length > 0 ? (
                <div className="space-y-2">
                  {(form.documentos || []).map((doc) => (
                    <div key={doc.nombre}
                         className="flex items-center gap-3 px-3 py-2.5 bg-[#FEF7F8] border border-[#E8D0D5] rounded-lg">
                      <span className="text-lg shrink-0">{DOC_ICONS[doc.tipo] ?? '📄'}</span>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-slate-700 truncate">{doc.nombre}</div>
                        <div className="text-[10px] text-slate-400">{doc.size} · {doc.fecha}</div>
                      </div>
                      <button onClick={() => removeDoc(doc.nombre)}
                              className="text-slate-400 hover:text-red-500 transition-colors shrink-0">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-sm text-slate-400 py-4">No hay documentos cargados aún.</p>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#F0DDE0] flex justify-end gap-3 shrink-0 bg-[#FEF7F8]">
          <button onClick={onClose}
                  className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-[#F5D5DC] rounded-xl transition-colors">
            Cancelar
          </button>
          <button onClick={handleSave}
                  className="flex items-center gap-2 px-5 py-2 text-white text-sm font-bold rounded-xl transition-colors shadow-md"
                  style={{ backgroundColor: BRAND }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#7A0F24'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = BRAND}>
            <Save className="w-4 h-4" />
            Guardar cambios
          </button>
        </div>
      </div>
    </div>
  )
}
