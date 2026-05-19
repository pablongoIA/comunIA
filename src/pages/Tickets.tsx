import { useState, useEffect } from 'react';
import { MOCK_TICKETS } from '../lib/mockData';
import { useAuth } from '../contexts/AuthContext';
import { Plus, Tag, Clock, User, AlertTriangle } from 'lucide-react';
import { clsx } from 'clsx';
import { format } from 'date-fns';

interface TicketObj {
  id: string;
  codigo?: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  category: string;
  createdAt: string;
  creator: { name: string };
  assignee?: { name: string } | null;
  community?: { name: string };
}

export default function Tickets() {
  const [tickets, setTickets] = useState<TicketObj[]>(MOCK_TICKETS as any);
  const { user } = useAuth();
  const isAdmin = user?.role !== 'RESIDENT';
  const [showModal, setShowModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const loadTickets = async () => {
    // No-op for mock
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      alert('Funcionalidad de creación mockeada.');
      setShowModal(false);
      setNewTitle('');
      setNewDesc('');
    }, 500);
  };

  const handleStatusChange = async (id: string, status: string) => {
    setTickets(tickets.map(t => t.id === id ? { ...t, status } : t));
  };

  const statusColors: any = {
    'NEW': 'bg-[#dbeafe] text-[#1e40af]',
    'IN_PROGRESS': 'bg-[#fef3c7] text-[#92400e]',
    'CLOSED': 'bg-[#f1f5f9] text-[#475569]'
  };

  const priorityColors: any = {
    'LOW': 'text-slate-500',
    'MEDIUM': 'text-amber-500',
    'HIGH': 'text-red-500'
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-5 rounded-2xl border border-slate-200 shadow-[0_2px_4px_rgba(0,0,0,0.02)]">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Tickets</h1>
          <p className="text-sm text-slate-500 mt-1">
            Gestión de solicitudes e incidencias.
          </p>
        </div>
        {!isAdmin && (
          <button 
            onClick={() => setShowModal(true)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition flex items-center gap-2"
          >
            <Plus className="w-5 h-5" /> Nuevo Ticket
          </button>
        )}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-[0_2px_4px_rgba(0,0,0,0.02)] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500">
              <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider">Asunto</th>
              <th className="py-3 px-4 hidden md:table-cell text-xs font-semibold uppercase tracking-wider">Comunidad</th>
              <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider">Categoría</th>
              <th className="py-3 px-4 hidden sm:table-cell text-xs font-semibold uppercase tracking-wider">Asignado</th>
              <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider">Estado</th>
              <th className="py-3 px-4 hidden sm:table-cell text-xs font-semibold uppercase tracking-wider">Fecha</th>
              {isAdmin && <th className="py-3 px-4 text-right text-xs font-semibold uppercase tracking-wider">Acción</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tickets.map(t => (
              <tr key={t.id} className="hover:bg-slate-50 transition cursor-pointer group" onClick={() => window.location.href = `/tickets/${t.id}`}>
                <td className="py-4 px-4 align-top">
                  <div className="font-bold text-[0.7rem] text-blue-600 mb-1">{t.codigo}</div>
                  <div className="font-medium text-[0.85rem] text-slate-900 group-hover:text-blue-600 transition">{t.title}</div>
                  <div className="flex items-center gap-2 text-[0.65rem] mt-1 font-semibold tracking-wider uppercase text-slate-500">
                    <AlertTriangle className={clsx("w-3h-3", priorityColors[t.priority])} /> {t.priority}
                  </div>
                </td>
                <td className="py-4 px-4 align-top text-slate-600 hidden md:table-cell text-[0.85rem]">
                  {t.community?.name || 'Edificio Los Alerces'}
                </td>
                <td className="py-4 px-4 align-top text-slate-600 text-[0.85rem]">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-xs font-medium border border-slate-200">
                    <Tag className="w-3.5 h-3.5" />
                    {t.category}
                  </span>
                </td>
                <td className="py-4 px-4 align-top text-slate-600 hidden sm:table-cell text-[0.85rem]">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-slate-400" />
                    {t.assignee?.name || '---'}
                  </div>
                </td>
                <td className="py-4 px-4 align-top">
                  <span className={clsx("px-2.5 py-1 rounded-md text-[0.7rem] font-semibold tracking-wider uppercase", statusColors[t.status])}>
                    {t.status}
                  </span>
                </td>
                <td className="py-4 px-4 align-top text-[0.85rem] text-slate-500 hidden sm:table-cell">
                  <div className="flex items-center gap-1.5 text-xs">
                    <Clock className="w-3.5 h-3.5" />
                    {format(new Date(t.createdAt), 'dd MMM yyyy')}
                  </div>
                </td>
                {isAdmin && (
                  <td className="py-4 px-4 align-top text-right">
                    <select
                      value={t.status}
                      onChange={(e) => handleStatusChange(t.id, e.target.value)}
                      className="border border-slate-300 rounded-md text-xs py-1.5 pl-2 pr-6 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white cursor-pointer hover:bg-slate-50 font-medium"
                    >
                      <option value="NEW">Nuevo</option>
                      <option value="IN_PROGRESS">En Progreso</option>
                      <option value="CLOSED">Cerrado</option>
                    </select>
                  </td>
                )}
              </tr>
            ))}
            {tickets.length === 0 && (
              <tr>
                <td colSpan={isAdmin ? 7 : 6} className="py-8 text-center text-[0.85rem] text-slate-500">
                  No hay tickets creados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-neutral-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6">
            <h2 className="text-xl font-bold bg-white text-neutral-900 mb-4">Crear Ticket</h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Título</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ej: Fuga de agua en el baño (para alta prioridad automática)"
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none transition"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Descripción</label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none transition h-32"
                  required
                />
              </div>
              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 rounded-lg transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                >
                  Enviar Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
