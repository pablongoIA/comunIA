import { useState } from 'react';
import { MOCK_ANNOUNCEMENTS } from '../lib/mockData';
import { format } from 'date-fns';
import { Megaphone } from 'lucide-react';

export default function Announcements() {
  const [comunicados, setComunicados] = useState<any[]>(MOCK_ANNOUNCEMENTS);

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-[0_2px_4px_rgba(0,0,0,0.02)]">
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">Comunicados</h1>
        <p className="text-sm text-slate-500 mt-1">Anuncios importantes de la comunidad.</p>
      </div>

      <div className="space-y-5">
        {comunicados.map((c) => (
          <div key={c.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-[0_2px_4px_rgba(0,0,0,0.02)] flex gap-4 overflow-hidden">
            <div className="hidden sm:block shrink-0 pt-1">
              <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-blue-500">
                <Megaphone className="w-5 h-5" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h3 className="text-lg font-bold text-slate-900">{c.title}</h3>
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
                <span>{c.community?.name}</span> &bull; <span>{format(new Date(c.createdAt), 'dd MMM yyyy')}</span>
              </p>
              <div className="text-[0.85rem] text-slate-700 leading-relaxed">
                {c.content}
              </div>
            </div>
          </div>
        ))}
        {comunicados.length === 0 && (
          <div className="py-12 text-center text-sm text-slate-500">
            No hay comunicados.
          </div>
        )}
      </div>
    </div>
  );
}
