
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  Plus, 
  ChevronRight, 
  QrCode,
  LogOut,
  LayoutDashboard,
  ListOrdered,
  Smartphone,
  Search,
  Settings,
  MoreVertical
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { useAppContext } from '../context/AppContext';
import { INITIAL_QUEUE } from '../mock-data/mockData';
import { TokenStatus } from '../types';

interface StaffDashboardProps {
  view?: 'dashboard' | 'queue';
}

const StaffDashboard: React.FC<StaffDashboardProps> = ({ view = 'dashboard' }) => {
  const navigate = useNavigate();
  const { logout, user } = useAppContext();
  const [queue] = useState(INITIAL_QUEUE);

  const stats = [
    { label: 'Active Tokens', value: 42, icon: Users, color: 'blue' },
    { label: 'Completed Today', value: 28, icon: CheckCircle, color: 'green' },
    { label: 'In Waiting', value: 12, icon: Clock, color: 'amber' },
    { label: 'Critical / Delayed', value: 2, icon: AlertTriangle, color: 'red' },
  ];

  const chartData = [
    { name: '08:00', tokens: 12 },
    { name: '10:00', tokens: 25 },
    { name: '12:00', tokens: 40 },
    { name: '14:00', tokens: 32 },
    { name: '16:00', tokens: 18 },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex font-medium">
      {/* Sidebar */}
      <aside className="w-24 lg:w-72 bg-[#f8fbff] dark:bg-slate-900 border-r border-blue-50 dark:border-slate-800 flex flex-col p-6">
        <div className="mb-12 flex items-center gap-4 px-2">
          <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200 shrink-0">
            <LayoutDashboard size={24} strokeWidth={2.5} />
          </div>
          <span className="hidden lg:block text-2xl font-black text-slate-900 dark:text-white tracking-tight">InclusyQ</span>
        </div>

        <nav className="flex-1 space-y-4">
          <button 
            onClick={() => navigate('/staff/dashboard')} 
            className={`w-full flex items-center gap-5 p-4 rounded-2xl transition-all ${view === 'dashboard' ? 'bg-white dark:bg-blue-600 shadow-sm text-blue-600 dark:text-white font-bold' : 'text-slate-500 hover:bg-white'}`}
          >
            <LayoutDashboard size={24} />
            <span className="hidden lg:block">Dashboard</span>
          </button>
          <button 
            onClick={() => navigate('/staff/queue')} 
            className={`w-full flex items-center gap-5 p-4 rounded-2xl transition-all ${view === 'queue' ? 'bg-white shadow-sm text-blue-600 font-bold' : 'text-slate-500 hover:bg-white'}`}
          >
            <ListOrdered size={24} />
            <span className="hidden lg:block">Queue Management</span>
          </button>
          <button onClick={() => navigate('/staff/link-physical-token')} className="w-full flex items-center gap-5 p-4 rounded-2xl text-slate-500 hover:bg-white dark:hover:bg-slate-800 transition-all">
            <Smartphone size={24} />
            <span className="hidden lg:block">Pager Linking</span>
          </button>
          <button className="w-full flex items-center gap-5 p-4 rounded-2xl text-slate-500 hover:bg-white dark:hover:bg-slate-800 transition-all">
            <Settings size={24} />
            <span className="hidden lg:block">Settings</span>
          </button>
        </nav>

        <button onClick={logout} className="mt-auto flex items-center gap-5 p-4 rounded-2xl text-red-500 hover:bg-red-50 transition-colors font-bold">
          <LogOut size={24} />
          <span className="hidden lg:block">Sign Out</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto p-8 lg:p-12">
          <header className="flex flex-col xl:flex-row xl:items-center justify-between gap-8 mb-12">
            <div>
              <p className="text-blue-600 font-black uppercase tracking-widest text-xs mb-2">Hospital Console</p>
              <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                {view === 'dashboard' ? 'Overview' : 'Queue Management'}
              </h1>
              <p className="text-slate-500 mt-1">Status: Terminal 04 • {user?.role} Station</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <div className="relative group">
                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Find patient..." 
                  className="pl-12 pr-6 py-3.5 bg-slate-50 dark:bg-slate-900 border border-transparent focus:border-blue-500 rounded-2xl focus:outline-none w-64 transition-all"
                />
              </div>
              <Button size="md" className="rounded-2xl">
                <Plus size={18} className="mr-2" /> Add Entry
              </Button>
            </div>
          </header>

          {view === 'dashboard' ? (
            <>
              {/* Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-[#f8fbff] dark:bg-slate-900 p-8 rounded-[2rem] border border-blue-50 dark:border-slate-800 transition-all hover:shadow-lg hover:shadow-blue-100">
                    <div className={`p-3 rounded-2xl w-fit mb-6 ${
                      stat.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                      stat.color === 'green' ? 'bg-green-100 text-green-600' :
                      stat.color === 'amber' ? 'bg-amber-100 text-amber-600' :
                      'bg-red-100 text-red-600'
                    }`}>
                      <stat.icon size={24} />
                    </div>
                    <div className="space-y-1">
                      <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{stat.label}</span>
                      <div className="text-4xl font-black text-slate-900 dark:text-white">{stat.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
                <div className="xl:col-span-2 space-y-10">
                  <Card className="bg-white border-blue-50">
                    <h3 className="font-black text-xl text-slate-900 dark:text-white mb-8 tracking-tight">Queue Flow</h3>
                    <div className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                          <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 700}} />
                          <Tooltip cursor={{ fill: '#f8fbff' }} contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', padding: '15px' }} />
                          <Bar dataKey="tokens" fill="#3b82f6" radius={[8, 8, 8, 8]} barSize={40} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>
                </div>
                <div className="space-y-10">
                  <Card className="bg-[#f8fbff] border-none">
                    <h3 className="font-black text-xl text-slate-900 dark:text-white mb-8 tracking-tight">Physician Status</h3>
                    <div className="space-y-5">
                      {[
                        { name: 'Dr. Mitchell', status: 'In Session' },
                        { name: 'Dr. Wilson', status: 'Available' }
                      ].map((doc, i) => (
                        <div key={i} className="flex items-center justify-between p-5 rounded-[1.5rem] bg-white border border-blue-50">
                          <div className="font-bold text-slate-900">{doc.name}</div>
                          <div className={`w-3 h-3 rounded-full ${doc.status === 'Available' ? 'bg-green-500' : 'bg-amber-500'}`}></div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            </>
          ) : (
            /* Queue View */
            <Card className="bg-white border-blue-50">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-slate-400 uppercase text-xs font-black tracking-widest border-b border-slate-50 pb-6">
                      <th className="pb-6 px-2">Ref</th>
                      <th className="pb-6">Patient</th>
                      <th className="pb-6">Doctor</th>
                      <th className="pb-6">Status</th>
                      <th className="pb-6">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {queue.map(token => (
                      <tr key={token.id} className="group hover:bg-[#f8fbff]">
                        <td className="py-6 px-2 font-black text-slate-900 text-lg">{token.number}</td>
                        <td className="py-6 font-bold text-slate-800">{token.patientName}</td>
                        <td className="py-6 text-slate-500 font-bold">{token.doctorName}</td>
                        <td className="py-6">
                          <span className={`px-4 py-1.5 rounded-xl text-xs font-black border uppercase tracking-wider ${
                            token.status === TokenStatus.IN_PROGRESS ? 'bg-green-50 text-green-600 border-green-100' :
                            'bg-blue-50 text-blue-600 border-blue-100'
                          }`}>
                            {token.status}
                          </span>
                        </td>
                        <td className="py-6">
                          <button className="p-2 text-slate-400 hover:text-blue-600"><MoreVertical size={20} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default StaffDashboard;
