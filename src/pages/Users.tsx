import { useState } from 'react';
import { MOCK_USERS } from '../lib/mockData';
import { Users, UserPlus } from 'lucide-react';
import { clsx } from 'clsx';

export default function UsersList() {
  const [users] = useState<any[]>(MOCK_USERS);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-5 rounded-2xl border border-slate-200 shadow-[0_2px_4px_rgba(0,0,0,0.02)]">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-fuchsia-500" /> Directorio de Usuarios
          </h1>
          <p className="text-sm text-slate-500 mt-1">Gestión de Administradores, Comités y Residentes.</p>
        </div>
        <button 
          onClick={() => alert("Funcionalidad Mockeada")} 
          className="bg-slate-800 hover:bg-black text-white px-4 py-2 rounded-lg font-medium transition flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" /> Invitar
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-[0_2px_4px_rgba(0,0,0,0.02)] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
              <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider">Nombre del Usuario</th>
              <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider">Rol</th>
              <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider">Unidad Vinculada</th>
              <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map(u => (
              <tr key={u.id} className="hover:bg-slate-50 transition p-2">
                <td className="py-4 px-4 text-sm">
                   <div className="font-bold text-slate-900">{u.name}</div>
                   <div className="text-xs text-slate-500">{u.email}</div>
                </td>
                <td className="py-4 px-4 text-xs">
                   <span className={clsx("px-2 py-1 uppercase tracking-widest font-bold rounded", u.role === 'ADMIN' ? 'bg-fuchsia-100 text-fuchsia-800' : 'bg-slate-100 text-slate-600')}>{u.role}</span>
                </td>
                <td className="py-4 px-4 text-sm text-slate-600 font-medium">{u.unitId || '---'}</td>
                <td className="py-4 px-4 text-sm">
                   <span className={clsx("px-2 py-1 text-xs font-bold rounded-md bg-green-50 text-green-600 uppercase tracking-wide")}>Verificado</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
