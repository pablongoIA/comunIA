import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { MOCK_TICKETS } from '../lib/mockData';
import { ArrowLeft, Send, AlertTriangle, Clock, Tag, User } from 'lucide-react';
import { clsx } from 'clsx';
import { format } from 'date-fns';

export default function TicketDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [ticket, setTicket] = useState<any>(null);
  const [replyContent, setReplyContent] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const found = MOCK_TICKETS.find(t => t.id === id);
    if(found) setTicket(found);
    else navigate('/tickets');
  }, [id, navigate]);

  const handleReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyContent.trim()) return;
    setSending(true);
    
    // Mock Append
    setTimeout(() => {
      const newMsg = {
        id: Math.random().toString(),
        senderType: user?.role === 'RESIDENT' ? 'RESIDENT' : 'ADMIN',
        senderEmail: user?.email,
        content: replyContent,
        createdAt: new Date().toISOString()
      };
      setTicket((prev: any) => ({
        ...prev,
        messages: [...(prev.messages || []), newMsg]
      }));
      setReplyContent('');
      setSending(false);
    }, 500);
  };

  if(!ticket) return <div className="p-8">Cargando ticket...</div>;

  const isAdmin = user?.role !== 'RESIDENT';

  return (
    <div className="max-w-4xl max-h-screen flex flex-col -m-4 md:-m-8">
      
      {/* Header View */}
      <div className="bg-white p-4 md:p-5 border-b border-slate-200 shadow-[0_2px_4px_rgba(0,0,0,0.02)] shrink-0 z-10 sticky top-0">
        <div className="flex items-center gap-3 mb-3 md:mb-4">
           <button onClick={() => navigate('/tickets')} className="p-1.5 hover:bg-slate-100 rounded-md transition text-slate-500">
             <ArrowLeft className="w-5 h-5 md:w-5 md:h-5"/>
           </button>
           <h1 className="text-[1.1rem] md:text-xl font-bold text-slate-900 tracking-tight flex-1 flex flex-col md:flex-row md:items-center gap-1 md:gap-2 leading-tight">
             <span className="text-blue-600 bg-blue-50 px-2 py-0.5 md:py-1 rounded-md text-xs w-max">{ticket.codigo}</span> 
             <span>{ticket.title}</span>
           </h1>
        </div>
        
        <div className="flex flex-wrap gap-2 md:gap-4 text-[0.65rem] md:text-xs font-semibold tracking-wider uppercase text-slate-500 pl-10">
           <span className="flex items-center gap-1"><Tag className="w-3.5 h-3.5"/> {ticket.category}</span>
           <span className="flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" /> PRIORIDAD: {ticket.priority}</span>
           <span className="flex items-center gap-1"><User className="w-3.5 h-3.5"/> {ticket.creator?.name} <span className="hidden sm:inline">({ticket.creator?.email})</span></span>
        </div>
      </div>

      {/* Main Thread area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-4 md:space-y-6 pb-40">
         {ticket.messages?.map((msg: any, idx: number) => {
            const isMe = msg.senderEmail === user?.email;
            return (
              <div key={msg.id} className={clsx("flex flex-col max-w-[90%] md:max-w-[85%]", isMe ? "ml-auto items-end" : "mr-auto items-start")}>
                 <span className="text-[0.60rem] md:text-[0.65rem] uppercase tracking-wider text-slate-400 mb-1 ml-1">
                   {msg.senderType === 'SYSTEM' ? 'Sistema' : msg.senderEmail} &bull; {format(new Date(msg.createdAt), 'dd MMM HH:mm')}
                 </span>
                 <div className={clsx(
                    "p-3.5 md:p-4 rounded-2xl text-[0.85rem] md:text-[0.9rem] shadow-sm whitespace-pre-wrap leading-relaxed",
                    isMe ? "bg-blue-600 text-white rounded-br-none" : "bg-white border border-slate-200 text-slate-700 rounded-bl-none"
                 )}>
                    {msg.content}
                 </div>
              </div>
            )
         })}
      </div>

      {/* Reply bar fixed at bottom */}
      <div className="bg-white p-3 md:p-4 border-t border-slate-200 sticky bottom-0 z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
         <form onSubmit={handleReply} className="max-w-4xl mx-auto flex gap-2 md:gap-3 relative">
            <textarea 
               value={replyContent}
               onChange={(e) => setReplyContent(e.target.value)}
               placeholder="Escribe tu respuesta..."
               className="flex-1 resize-none bg-slate-50 border border-slate-200 rounded-xl px-3 md:px-4 py-2.5 md:py-3 min-h-[50px] md:min-h-[60px] max-h-[120px] text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
               disabled={sending}
               required
            />
            <button 
              type="submit" 
              disabled={sending}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl px-4 md:px-5 flex items-center justify-center font-medium transition self-end h-[50px] md:h-[60px]"
            >
               {sending ? '...' : <><Send className="w-5 h-5 md:mr-2"/><span className="hidden md:inline">Enviar</span></>}
            </button>
         </form>
         <div className="text-center mt-2 md:mt-3 text-[0.55rem] md:text-[0.65rem] text-red-500 uppercase font-bold tracking-widest px-2">
            Uso obligatorio de portal: Responder al email del residente directamente fallará. Todos los correos del hilo se adjuntan aquí automáticamente.
         </div>
      </div>

    </div>
  );
}
