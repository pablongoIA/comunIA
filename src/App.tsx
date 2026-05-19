import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Tickets from './pages/Tickets';
import TicketDetail from './pages/TicketDetail';
import Expenses from './pages/Expenses';
import Announcements from './pages/Announcements';
import SystemLogs from './pages/SystemLogs';
import EmailSimulator from './pages/EmailSimulator';
import Communities from './pages/Communities';
import Units from './pages/Units';
import UsersList from './pages/Users';
import Settings from './pages/Settings';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="tickets" element={<Tickets />} />
            <Route path="tickets/:id" element={<TicketDetail />} />
            <Route path="gastos" element={<Expenses />} />
            <Route path="comunicados" element={<Announcements />} />
            
            {/* Admin Only Routes */}
            <Route path="comunidades" element={<Communities />} />
            <Route path="unidades" element={<Units />} />
            <Route path="usuarios" element={<UsersList />} />
            <Route path="configuracion" element={<Settings />} />
            <Route path="logs" element={<SystemLogs />} />
            <Route path="simular-correo" element={<EmailSimulator />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

