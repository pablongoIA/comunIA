import { Settings as SettingsIcon, ShieldCheck, Mail, Database } from 'lucide-react';

export default function Settings() {
  return (
    <div className="max-w-3xl space-y-6">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-[0_2px_4px_rgba(0,0,0,0.02)]">
        <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-slate-400" /> Configuración General
        </h1>
        <p className="text-sm text-slate-500 mt-1">Ajustes avanzados y variables del sistema MOCK.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-[0_2px_4px_rgba(0,0,0,0.02)] p-6 space-y-6">
         
         <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2 mb-3"><Mail className="w-4 h-4"/> Worker de Correos IMAP</h3>
             <label className="flex items-center gap-3 cursor-pointer">
               <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
               <span className="text-sm text-slate-700 font-medium">Activar lectura de correos vía soporte@kastor.cl</span>
             </label>
             <label className="flex items-center gap-3 cursor-pointer mt-2">
               <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
               <span className="text-sm text-slate-700 font-medium">Crear usuarios provisionales automáticamente si el email no existe</span>
             </label>
         </div>

         <div className="pt-6 border-t border-slate-100">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2 mb-3"><ShieldCheck className="w-4 h-4"/> Reglas de SLA</h3>
            <div className="flex flex-col gap-2 max-w-sm">
                <label className="text-sm font-medium text-slate-600">Tiempo máximo de primera respuesta (horas)</label>
                <input type="number" defaultValue={4} className="border border-slate-300 rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
         </div>

         <div className="pt-6 border-t border-slate-100">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2 mb-3"><Database className="w-4 h-4"/> Peligro</h3>
            <button className="bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-lg text-sm font-bold transition">Limpiar Base de Datos</button>
         </div>

      </div>
    </div>
  );
}
