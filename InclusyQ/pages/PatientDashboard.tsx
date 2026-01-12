
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Clock, Bell, User, Heart, ChevronRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { TokenStatus } from '../types';

const PatientDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, activeToken, notifications, logout } = useAppContext();

  const getStatusColor = (status: TokenStatus) => {
    switch(status) {
      case TokenStatus.IN_PROGRESS: return 'bg-green-50 text-green-600 border-green-100';
      case TokenStatus.NEXT: return 'bg-blue-50 text-blue-600 border-blue-100';
      case TokenStatus.WAITING: return 'bg-amber-50 text-amber-600 border-amber-100';
      case TokenStatus.DELAYED: return 'bg-red-50 text-red-600 border-red-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f7ff] dark:bg-slate-950 pb-32">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 px-6 py-8 rounded-b-[3.5rem] shadow-sm mb-10 border-b border-blue-50 dark:border-slate-800">
        <div className="max-w-5xl mx-auto flex justify-between items-center px-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-200">
              {user?.name?.[0] || 'G'}
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white">Hi, {user?.name || 'Guest'}</h1>
              <p className="text-slate-500 font-medium">Your health, our priority.</p>
            </div>
          </div>
          <button onClick={logout} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl hover:bg-slate-100 transition-colors">
            <User size={24} className="text-slate-600 dark:text-slate-300" />
          </button>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-6 space-y-12">
        {/* Active Token Card */}
        <section>
          <div className="flex justify-between items-end mb-6 px-2">
            <div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-1">Current Appointment</h2>
              <p className="text-slate-500 font-medium">Tracking your queue in real-time</p>
            </div>
            {activeToken && (
              <span className={`px-4 py-2 rounded-2xl text-sm font-bold border ${getStatusColor(activeToken.status)}`}>
                {activeToken.status.replace('_', ' ')}
              </span>
            )}
          </div>

          {activeToken ? (
            <Card className="relative overflow-hidden border-2 border-white shadow-xl shadow-blue-100/50">
              <div className="flex flex-col lg:flex-row justify-between gap-10">
                <div className="flex-1">
                  <div className="flex items-center gap-3 text-blue-600 mb-6 font-bold bg-blue-50 w-fit px-4 py-2 rounded-xl">
                    <Clock size={20} />
                    <span>~{activeToken.estimatedWait} mins wait</span>
                  </div>
                  <div className="mb-6">
                    <span className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-2 block">Token Number</span>
                    <h3 className="text-6xl font-black text-slate-900 dark:text-white tracking-tighter">{activeToken.number}</h3>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xl font-bold text-slate-800 dark:text-slate-200">{activeToken.doctorName}</p>
                    <p className="text-slate-500 font-medium flex items-center gap-2">
                      <Heart size={16} className="text-blue-400" />
                      {activeToken.department} • {activeToken.hospitalName}
                    </p>
                  </div>
                </div>
                
                <div className="lg:w-1/3 flex flex-col justify-center items-center bg-blue-50/50 dark:bg-blue-900/10 rounded-[2.5rem] p-8 border border-blue-50">
                  <div className="relative h-40 w-40 flex items-center justify-center mb-4">
                    <svg className="h-full w-full -rotate-90">
                      <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white dark:text-slate-800" />
                      <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray={440} strokeDashoffset={440 * (1 - 0.7)} className="text-blue-500 rounded-full" />
                    </svg>
                    <div className="absolute text-center">
                      <span className="text-4xl font-black text-slate-900 dark:text-white">{activeToken.position}</span>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">In Line</p>
                    </div>
                  </div>
                  <p className="text-blue-600 font-black text-sm uppercase tracking-widest">Next turn soon</p>
                </div>
              </div>

              {/* Enhanced Progress Bar */}
              <div className="mt-12 h-4 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-white">
                <div 
                  className="h-full bg-blue-600 transition-all duration-1000 shadow-[0_0_15px_rgba(37,99,235,0.3)]" 
                  style={{ width: `${Math.min(100, (10 / (activeToken.position + 1)) * 10)}%` }}
                ></div>
              </div>
            </Card>
          ) : (
            <Card className="text-center py-16 bg-white/50 border-dashed border-2 border-blue-100 shadow-none">
              <div className="bg-blue-50 w-20 h-20 rounded-3xl flex items-center justify-center text-blue-500 mx-auto mb-6">
                <Calendar size={40} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">No active tokens</h3>
              <p className="text-slate-500 mb-8 max-w-xs mx-auto">You haven't booked any appointments yet. Search for a hospital to begin.</p>
              <Button onClick={() => navigate('/patient/search')} size="lg" className="rounded-2xl">
                Find a Hospital
              </Button>
            </Card>
          )}
        </section>

        {/* Quick Actions - Polished Grids */}
        <section>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6">Quick Services</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Hospitals', icon: Search, color: 'blue', path: '/patient/search' },
              { label: 'History', icon: Clock, color: 'slate', path: '#' },
              { label: 'Nearby', icon: MapPin, color: 'sky', path: '#' },
              { label: 'Profile', icon: User, color: 'indigo', path: '#' }
            ].map((item, idx) => (
              <button 
                key={idx} 
                onClick={() => item.path !== '#' && navigate(item.path)}
                className="group bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] flex flex-col items-center gap-4 hover:shadow-xl hover:shadow-blue-100 hover:-translate-y-2 transition-all duration-300 border border-blue-50 dark:border-slate-800"
              >
                <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-2xl text-blue-600 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <item.icon size={28} />
                </div>
                <span className="font-bold text-slate-700 dark:text-slate-300">{item.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Alerts Section */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Recent Alerts</h2>
            <button className="text-blue-600 font-bold text-sm">Clear All</button>
          </div>
          <div className="space-y-4">
            {notifications.length > 0 ? notifications.map((note, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-3xl flex items-center gap-5 border border-blue-50 dark:border-slate-800 shadow-sm animate-in slide-in-from-left duration-500">
                <div className="bg-blue-100 dark:bg-blue-900/40 p-3 rounded-2xl text-blue-600">
                  <Bell size={20} />
                </div>
                <p className="text-slate-700 dark:text-slate-300 font-semibold flex-1 leading-relaxed">{note}</p>
                <ChevronRight size={18} className="text-slate-300" />
              </div>
            )) : (
              <div className="p-12 text-center bg-white/40 rounded-[2.5rem] border-2 border-dashed border-slate-100">
                <p className="text-slate-400 font-medium italic">Your notification center is clear.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Floating Bottom Nav */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-lg glass h-20 rounded-3xl flex items-center justify-around px-8 shadow-2xl shadow-blue-200/50 z-50 border border-white/60">
        <button onClick={() => navigate('/patient/dashboard')} className="p-4 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-200"><Calendar size={24} /></button>
        <button onClick={() => navigate('/patient/search')} className="p-4 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-2xl transition-all"><Search size={24} /></button>
        <button className="p-4 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-2xl transition-all"><Clock size={24} /></button>
        <button className="p-4 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-2xl transition-all"><User size={24} /></button>
      </nav>
    </div>
  );
};

export default PatientDashboard;
