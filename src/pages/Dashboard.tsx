import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Building2, Ticket, AlertCircle, Clock } from 'lucide-react';
import { MOCK_TICKETS } from '../lib/mockData';

export default function Dashboard() {
  const { user } = useAuth();
  const isAdmin = user?.role !== 'RESIDENT';

  const [tickets, setTickets] = useState<any[]>(MOCK_TICKETS);

  const activeTickets = tickets.filter(t => t.status !== 'CLOSED').length;
  // Ticket desatendido si esta NEW o si WAITING y fue creado hace > 4 horas. (Simplified for MVP)
  const SLA_delayed = tickets.filter(t => t.status === 'NEW').length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-4 gap-5 auto-rows-[minmax(120px,auto)] h-[calc(100vh-64px-48px)]">
      
      {/* Welcome Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-[0_2px_4px_rgba(0,0,0,0.02)] flex flex-col md:col-span-2 md:row-span-1 justify-center">
        <h1 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Bienvenido</h1>
        <p className="text-2xl font-bold text-slate-900">{user?.name}</p>
        <p className="text-xs font-medium text-green-500 mt-1">
          {isAdmin ? 'Panel de administración' : `Depto ${user?.unit?.number}`}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-[0_2px_4px_rgba(0,0,0,0.02)] flex flex-col justify-center">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Tickets Activos</h2>
        <div className="text-3xl flex items-center gap-2 font-bold text-slate-900">
           {activeTickets} <Ticket className="text-slate-300 w-6 h-6"/>
        </div>
      </div>

      {isAdmin ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-[0_2px_4px_rgba(0,0,0,0.02)] flex flex-col justify-center border-l-4 border-l-red-500">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-red-500 mb-2">Desatendidos / Tiempos SLA</h2>
          <div className="text-3xl flex items-center gap-2 font-bold text-slate-900">
             {SLA_delayed} <Clock className="text-slate-300 w-6 h-6"/>
          </div>
          <div className="text-xs mt-1 text-slate-500 font-medium tracking-wide">Respuestas pendientes</div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-[0_2px_4px_rgba(0,0,0,0.02)] flex flex-col justify-center">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Gastos Pendientes</h2>
          <div className="text-3xl flex items-center gap-2 font-bold text-slate-900">
             1 <AlertCircle className="text-slate-300 w-6 h-6"/>
          </div>
        </div>
      )}
      
      {/* Rules rules panel (Residents only) or placeholder empty card */}
      {!isAdmin ? (
        <div className="bg-[#f8fafc] rounded-2xl border border-slate-200 p-5 shadow-[0_2px_4px_rgba(0,0,0,0.02)] flex flex-col md:col-span-2 md:row-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">Reglas Automáticas (Tokens)</h3>
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-2 text-xs bg-white p-2 rounded-md border-l-4 border-blue-500">
                <strong>MANTENCIÓN:</strong> "agua, fuga" &rarr; ALTA
              </div>
              <div className="flex items-center gap-2 text-xs bg-white p-2 rounded-md border-l-4 border-blue-500">
                <strong>GASTOS:</strong> "gasto, cobro" &rarr; MEDIA
              </div>
              <div className="flex items-center gap-2 text-xs bg-white p-2 rounded-md border-l-4 border-blue-500">
                <strong>RECLAMO:</strong> "ruido, vecino" &rarr; MEDIA
              </div>
            </div>
            <div className="text-[0.7rem] text-slate-500 mt-4">La IA clasifica automáticamente tu solicitud.</div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-[0_2px_4px_rgba(0,0,0,0.02)] flex flex-col md:col-span-2 md:row-span-2">
           <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">Gestión de Tareas</h3>
           <p className="text-sm text-slate-600">Revisa los tickets pendientes y comunicados.</p>
        </div>
      )}

      {/* Extra filler card for bento layout demo */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-[0_2px_4px_rgba(0,0,0,0.02)] flex flex-col md:col-span-2 md:row-span-2 overflow-hidden justify-center items-center text-slate-300 text-sm">
        [Área en construcción - Más herramientas pronto]
      </div>
    </div>
  );
}
