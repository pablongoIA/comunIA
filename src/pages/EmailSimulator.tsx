import { useState } from 'react';
import { Mail, Send } from 'lucide-react';

export default function EmailSimulator() {
  const [email, setEmail] = useState('nuevo-residente@gmail.com');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [inReplyTo, setInReplyTo] = useState('');
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      alert('¡Email simulado mockeado! Revisa los tickets o los logs.');
      setSubject('');
      setBody('');
      setInReplyTo('');
      setSending(false);
    }, 1000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-[0_2px_4px_rgba(0,0,0,0.02)] flex items-center gap-4">
        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
           <Mail className="w-6 h-6"/>
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Cruce IMAP Mock</h1>
          <p className="text-sm text-slate-500">
            Simula la llegada de un correo electrónico a la casilla general <strong>soporte@kastor.cl</strong>.
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-[0_2px_4px_rgba(0,0,0,0.02)]">
         <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Remitente (From)</label>
              <input 
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
              <p className="text-[0.65rem] text-slate-400 mt-1">Nota: Si el correo no existe, el sistema creará un usuario Provisional.</p>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Asunto (Subject)</label>
              <input 
                type="text"
                value={subject}
                onChange={e => setSubject(e.target.value)}
                placeholder="Ej: Fuga de tubería principal"
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
              <p className="text-[0.65rem] text-slate-400 mt-1">Si incluyes `[TICKET-XXXXX]` se anexará al hilo en vez de crear uno nuevo.</p>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Cuerpo del Correo</label>
              <textarea 
                value={body}
                onChange={e => setBody(e.target.value)}
                placeholder="Estimados, tengo un problema de fuga en el pasillo..."
                className="w-full min-h-[120px] px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
               <button 
                type="submit" 
                disabled={sending}
                className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-6 py-2.5 flex items-center justify-center font-semibold transition"
               >
                 {sending ? 'Enviando...' : <><Send className="w-4 h-4 mr-2"/> Generar Evento SMTP</>}
               </button>
            </div>
         </form>
      </div>

    </div>
  )
}
