import { useState } from 'react';
import { MOCK_EXPENSES } from '../lib/mockData';
import { format } from 'date-fns';
import { FileText } from 'lucide-react';
import { clsx } from 'clsx';

export default function Expenses() {
  const [gastos, setGastos] = useState<any[]>(MOCK_EXPENSES);

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-[0_2px_4px_rgba(0,0,0,0.02)]">
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">Gastos Comunes</h1>
        <p className="text-sm text-slate-500 mt-1">Listado de cobros y deudas.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {gastos.map((g) => (
          <div key={g.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-[0_2px_4px_rgba(0,0,0,0.02)] flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-slate-100 p-2 rounded-lg">
                <FileText className="w-5 h-5 text-slate-500" />
              </div>
              <span className={clsx("px-2.5 py-1 text-[0.7rem] uppercase tracking-wider font-semibold rounded-md",
                g.status === 'PENDING' ? 'bg-[#fef3c7] text-[#92400e]' : 'bg-[#dcfce7] text-[#166534]'
              )}>
                {g.status === 'PENDING' ? 'PENDIENTE' : 'PAGADO'}
              </span>
            </div>
            
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Unidad {g.unit?.number} / {g.community?.name}</p>
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight mb-4">
              ${g.amount.toLocaleString('es-CL')}
            </h3>

            <div className="border-t border-slate-100 mt-auto pt-4 flex justify-between text-sm text-slate-500 font-medium">
              <span>Período</span>
              <span>{g.month}</span>
            </div>
          </div>
        ))}
        {gastos.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-500">
            No hay gastos comunes registrados.
          </div>
        )}
      </div>
    </div>
  );
}
