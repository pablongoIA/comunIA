import { useState } from 'react';
import { format } from 'date-fns';
import { Server, CheckCircle, XCircle } from 'lucide-react';
import { clsx } from 'clsx';
import { MOCK_LOGS } from '../lib/mockData';

export default function SystemLogs() {
  const [logs, setLogs] = useState<any[]>(MOCK_LOGS);
  const loading = false;

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-[0_2px_4px_rgba(0,0,0,0.02)] flex items-center gap-4">
        <div className="p-3 bg-red-50 text-red-600 rounded-xl">
           <Server className="w-6 h-6"/>
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Logs de Sistema (IMAP)</h1>
          <p className="text-sm text-slate-500">
            Registro de la ingesta de correos electrónicos desde el Worker.
          </p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-[0_2px_4px_rgba(0,0,0,0.02)] overflow-x-auto">
         {loading ? <div className="p-8 text-center text-slate-500">Cargando...</div> : (
           <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 bg-slate-50">
                <th className="py-3 px-4 text-[0.65rem] font-semibold uppercase tracking-wider">Fecha / Msg ID</th>
                <th className="py-3 px-4 text-[0.65rem] font-semibold uppercase tracking-wider">De (Email)</th>
                <th className="py-3 px-4 text-[0.65rem] font-semibold uppercase tracking-wider">Estado Worker</th>
                <th className="py-3 px-4 text-[0.65rem] font-semibold uppercase tracking-wider">Resultado (Outcome)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
               {logs.map((log: any) => (
                  <tr key={log.id} className="hover:bg-slate-50 transition">
                     <td className="py-3 px-4">
                       <div className="text-xs font-semibold text-slate-900">{format(new Date(log.createdAt), 'dd MMM yy HH:mm:ss')}</div>
                       <div className="text-[0.65rem] text-slate-400 mt-1 truncate max-w-[150px]">{log.messageId}</div>
                     </td>
                     <td className="py-3 px-4 text-[0.8rem] text-slate-700 font-medium">
                       {log.from}
                     </td>
                     <td className="py-3 px-4">
                        <span className={clsx("inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-[0.65rem] font-bold uppercase tracking-wider",
                          log.status === 'SUCCESS' ? 'bg-[#dcfce7] text-[#166534]' : 
                          log.status === 'DUPLICATE' ? 'bg-[#fef3c7] text-[#92400e]' : 'bg-[#fee2e2] text-[#991b1b]'
                        )}>
                          {log.processed ? <CheckCircle className="w-3" /> : <XCircle className="w-3"/>}
                           {log.status}
                        </span>
                     </td>
                     <td className="py-3 px-4 text-[0.75rem] text-slate-600 max-w-[200px] truncate">
                        {log.outcome || log.error || 'N/A'}
                     </td>
                  </tr>
               ))}
               {logs.length === 0 && (
                  <tr>
                     <td colSpan={4} className="py-8 text-center text-sm text-slate-500">
                        No hay logs registrados en el procesamiento IMAP.
                     </td>
                  </tr>
               )}
            </tbody>
           </table>
         )}
      </div>
    </div>
  );
}
