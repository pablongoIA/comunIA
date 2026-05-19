import { useState, useRef, useEffect } from 'react';
import { Outlet, Navigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { MOCK_USERS } from '../lib/mockData';
import { 
  LayoutDashboard, Ticket, DollarSign, Megaphone, LogOut, 
  Building2, Server, Mail, Home, Users, Settings as SettingsIcon, ChevronUp, ChevronDown, Menu, X
} from 'lucide-react';
import { clsx } from 'clsx';

export default function Layout() {
  const { user, loading, login, logout } = useAuth();
  const location = useLocation();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center font-sans">Cargando...</div>;
  if (!user) return <Navigate to="/login" replace />;

  const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Tickets', href: '/tickets', icon: Ticket },
  ];

  if (user.role !== 'RESIDENT') {
     navigation.push({ name: 'Comunidades', href: '/comunidades', icon: Building2 });
     navigation.push({ name: 'Unidades', href: '/unidades', icon: Home });
     navigation.push({ name: 'Usuarios', href: '/usuarios', icon: Users });
  }

  navigation.push({ name: 'Gastos Comunes', href: '/gastos', icon: DollarSign });
  navigation.push({ name: 'Comunicados', href: '/comunicados', icon: Megaphone });

  if (user.role !== 'RESIDENT') {
     navigation.push({ name: 'Configuración', href: '/configuracion', icon: SettingsIcon });
     navigation.push({ name: 'Logs (IMAP)', href: '/logs', icon: Server });
     navigation.push({ name: 'Simular Correo', href: '/simular-correo', icon: Mail });
  }

  return (
    <div className="min-h-screen bg-[#f4f7f6] flex font-sans text-slate-900 overflow-x-hidden">
      
      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 z-30 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={clsx(
        "bg-slate-800 text-white flex flex-col fixed h-full z-40 transition-transform duration-300 ease-in-out p-4 w-[260px]",
        isMobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full md:translate-x-0",
        "left-0 top-0"
      )}>
        <div className="flex items-center justify-between font-extrabold text-xl mb-6 pl-2 mt-2 md:mt-0">
          <div className="flex items-center gap-2">
            <span className="text-blue-500">🏢</span> comunIA
          </div>
          <button className="md:hidden text-slate-400 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="flex-1 space-y-1 overflow-y-auto pr-1 custom-scrollbar">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={clsx(
                  "flex items-center gap-3 px-4 py-3 md:py-2.5 rounded-xl text-[0.9rem] md:text-sm font-medium transition-all",
                  isActive 
                    ? "bg-blue-600 text-white shadow-md shadow-blue-900/30" 
                    : "hover:bg-white/5 opacity-70 hover:opacity-100"
                )}
              >
                <Icon className={clsx("w-5 h-5 md:w-4 md:h-4", isActive ? "text-white" : "")} />
                {item.name}
              </Link>
            );
          })}
        </div>
        
        <div className="pt-4 border-t border-white/10 mt-2 relative" ref={menuRef}>
          {/* USER SWITCHER MENU POPUP */}
          {showUserMenu && (
            <div className="absolute bottom-[calc(100%+8px)] left-0 w-full bg-slate-700/95 backdrop-blur border border-slate-600 rounded-2xl shadow-2xl overflow-hidden py-2 z-50 transform origin-bottom animate-in slide-in-from-bottom-2 fade-in">
               <div className="px-4 py-2 text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest bg-slate-800/50 mb-1 border-b border-slate-600/50">Cambiar Rol Mock</div>
               <div className="max-h-[250px] overflow-y-auto custom-scrollbar">
                 {MOCK_USERS.map(u => (
                    <button 
                      key={u.id} 
                      onClick={() => { login(u as any); setShowUserMenu(false); setIsMobileMenuOpen(false); }} 
                      className={clsx("w-full text-left px-4 py-2.5 text-sm hover:bg-blue-600 transition flex items-center justify-between group", user.id === u.id ? "bg-white/10" : "")}
                    >
                       <div>
                         <div className="font-semibold text-slate-100 group-hover:text-white transition line-clamp-1">{u.name}</div>
                         <div className="text-[0.65rem] text-slate-400 group-hover:text-blue-100 uppercase tracking-wider font-bold mt-0.5">{u.role}</div>
                       </div>
                       {user.id === u.id && <div className="w-2 h-2 rounded-full bg-blue-400 shrink-0 ml-2" />}
                    </button>
                 ))}
               </div>
               <div className="border-t border-slate-600 mt-1 pt-1">
                 <button onClick={logout} className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-400 hover:bg-red-500 hover:text-white transition font-medium">
                   <LogOut className="w-4 h-4"/> Cerrar Sesión
                 </button>
               </div>
            </div>
          )}

          {/* USER PROFILE TOGGLE */}
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="w-full flex items-center justify-between px-3 py-3 rounded-xl hover:bg-white/5 active:bg-white/10 transition-colors cursor-pointer group select-none"
          >
            <div className="text-left w-[85%] pr-2">
              <p className="text-[0.9rem] md:text-sm font-semibold text-white truncate max-w-full">{user.name}</p>
              <p className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-400 truncate mt-0.5 group-hover:text-slate-300 transition-colors">{user.role}</p>
            </div>
            {showUserMenu ? <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" /> : <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:pl-[260px] flex flex-col min-h-screen w-full">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 sticky top-0 z-10 shadow-[0_2px_4px_rgba(0,0,0,0.01)]">
          <div className="flex items-center gap-3">
             <button 
               className="md:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg transition"
               onClick={() => setIsMobileMenuOpen(true)}
             >
               <Menu className="w-6 h-6" />
             </button>
             <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-sm hidden sm:flex">
                {user.name.charAt(0).toUpperCase()}
             </div>
             <div className="text-sm">
               <strong className="text-slate-900 tracking-tight hidden sm:inline">{user.name}</strong>
               <span className="text-slate-500 mx-2 hidden sm:inline">/</span>
               <span className="text-slate-500 font-medium md:text-sm text-xs truncate max-w-[150px] inline-block align-bottom">{user?.unit?.community?.name || (user?.role === 'RESIDENT' ? 'Panel de Residente' : 'Administración')}</span>
             </div>
          </div>
          <div className="text-[0.65rem] md:text-xs font-bold uppercase tracking-widest text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200 whitespace-nowrap">
             MVP Local Mock
          </div>
        </header>

        <div className="p-4 md:p-8 flex-1 w-full relative max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
