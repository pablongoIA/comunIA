import { useState } from 'react';
import { MOCK_UNITS } from '../lib/mockData';
import { Home, Plus } from 'lucide-react';

export default function Units() {
  const [units] = useState<any[]>(MOCK_UNITS);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-5 rounded-2xl border border-slate-200 shadow-[0_2px_4px_rgba(0,0,0,0.02)]">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Home className="w-6 h-6 text-emerald-500" /> Unidades
          </h1>
          <p className="text-sm text-slate-500 mt-1">Gestión de departamentos o casas en cada comunidad.</p>
        </div>
        <button 
          onClick={() => alert("Funcionalidad Mockeada")} 
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium transition flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Nueva Unidad
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-[0_2px_4px_rgba(0,0,0,0.02)] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
              <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider">Número</th>
              <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider">Comunidad</th>
              <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider">Residente Asignado</th>
              <th className="py-3 px-4 text-right text-xs font-semibold uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {units.map(u => (
              <tr key={u.id} className="hover:bg-slate-50 transition p-2">
                <td className="py-4 px-4 font-bold text-slate-900 text-sm">Depto {u.number}</td>
                <td className="py-4 px-4 text-sm text-slate-600">{u.community}</td>
                <td className="py-4 px-4 text-sm text-slate-600">
                   <span className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded-md font-semibold select-none">{u.resident}</span>
                </td>
                <td className="py-4 px-4 text-sm font-medium text-right">
                   <button className="text-blue-600 hover:text-blue-800 transition">Gestionar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
