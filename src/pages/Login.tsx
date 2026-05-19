import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Building2, KeyRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MOCK_USERS } from '../lib/mockData';

export default function Login() {
  const [email, setEmail] = useState('admin@kastor.cl');
  const [password, setPassword] = useState('admin123'); // Ignored for mock
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const user = MOCK_USERS.find(u => u.email === email);
    if (user) {
       login(user as any);
       navigate('/');
    } else {
       setError('Credenciales inválidas (intente admin@kastor.cl o juan@gmail.com)');
    }
  };

  return (
    <div className="min-h-screen bg-neutral-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-neutral-200">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-blue-600 p-3 rounded-full mb-4">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-neutral-900 tracking-tight">Kastor MVP</h1>
          <p className="text-neutral-500 text-sm mt-1">Gestión de Comunidades</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition flex items-center justify-center gap-2"
          >
            <KeyRound className="w-4 h-4" /> Registrarse
          </button>
        </form>

        <div className="mt-8 bg-neutral-50 p-4 rounded-lg text-xs leading-relaxed text-neutral-600 border border-neutral-200">
          <p className="font-semibold mb-1">Cuentas de prueba:</p>
          <ul className="list-disc pl-4 space-y-1">
            <li>Admin: admin@kastor.cl / admin123</li>
            <li>Residente: juan@gmail.com / residente123</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
