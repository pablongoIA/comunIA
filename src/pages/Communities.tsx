import { useState } from 'react';
import { MOCK_COMMUNITIES } from '../lib/mockData';
import { Building2, Plus } from 'lucide-react';

export default function Communities() {
  const [communities] = useState<any[]>(MOCK_COMMUNITIES);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-5 rounded-2xl border border-slate-200 shadow-[0_2px_4px_rgba(0,0,0,0.02)]">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Building2 className="w-6 h-6 text-indigo-500" /> Comunidades
          </h1>
          <p className="text-sm text-slate-500 mt-1">Gestión de condominios y edificios.</p>
        </div>
        <button 
          onClick={() => alert("Funcionalidad Mockeada")} 
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Nueva Comunidad
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-[0_2px_4px_rgba(0,0,0,0.02)] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
              <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider">Nombre</th>
              <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider">Dirección</th>
              <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider">Unidades</th>
              <th className="py-3 px-4 text-right text-xs font-semibold uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {communities.map(c => (
              <tr key={c.id} className="hover:bg-slate-50 transition p-2">
                <td className="py-4 px-4 font-semibold text-slate-900 text-sm">{c.name}</td>
                <td className="py-4 px-4 text-sm text-slate-600">{c.address}</td>
                <td className="py-4 px-4 text-sm text-slate-600">
                   <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded font-bold">{c.unitCount}</span>
                </td>
                <td className="py-4 px-4 text-sm font-medium text-right">
                   <button className="text-indigo-600 hover:text-indigo-800 transition">Editar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
