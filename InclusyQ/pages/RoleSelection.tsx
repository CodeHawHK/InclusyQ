
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Stethoscope, HelpCircle, Activity } from 'lucide-react';
import { Button } from '../components/common/Button';
import { ThemeToggle } from '../components/common/ThemeToggle';
import { useAppContext } from '../context/AppContext';
import { UserRole } from '../types';

const RoleSelection: React.FC = () => {
  const navigate = useNavigate();
  const { setRole } = useAppContext();

  const handleSelect = (role: UserRole) => {
    setRole(role);
    if (role === UserRole.PATIENT) navigate('/patient/login');
    else navigate('/staff/login');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#f0f7ff] dark:bg-slate-950">
      <div className="absolute top-8 right-8">
        <ThemeToggle />
      </div>

      <header className="text-center mb-16 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="inline-flex items-center gap-3 bg-white dark:bg-slate-900 px-6 py-3 rounded-full shadow-sm mb-8 border border-blue-50">
          <Activity className="text-blue-500" size={24} />
          <span className="text-blue-600 font-extrabold tracking-tight text-xl">InclusyQ</span>
        </div>
        <h1 className="text-5xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
          Hospital queuing, <span className="text-blue-600">reimagined.</span>
        </h1>
        <p className="text-xl text-slate-500 dark:text-slate-400 max-w-xl mx-auto font-medium">
          A smart, accessible, and inclusive system for modern healthcare facilities.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-5xl px-4">
        {/* Patient Option */}
        <button
          onClick={() => handleSelect(UserRole.PATIENT)}
          className="group relative bg-white dark:bg-slate-900 p-12 rounded-[3.5rem] text-center transition-all hover:shadow-2xl hover:shadow-blue-200 dark:hover:shadow-blue-900/20 border-2 border-transparent hover:border-blue-100 focus:outline-none focus:ring-4 focus:ring-blue-100"
        >
          <div className="bg-blue-50 dark:bg-blue-900/20 p-8 rounded-3xl inline-block mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
            <User className="w-12 h-12" />
          </div>
          <h2 className="text-3xl font-extrabold mb-4 text-slate-900 dark:text-white">Patient</h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg font-medium leading-relaxed">Book slots, track live tokens, and get notified on your turn.</p>
        </button>

        {/* Staff Option */}
        <button
          onClick={() => handleSelect(UserRole.STAFF)}
          className="group relative bg-white dark:bg-slate-900 p-12 rounded-[3.5rem] text-center transition-all hover:shadow-2xl hover:shadow-blue-200 dark:hover:shadow-blue-900/20 border-2 border-transparent hover:border-blue-100 focus:outline-none focus:ring-4 focus:ring-blue-100"
        >
          <div className="bg-blue-50 dark:bg-blue-900/20 p-8 rounded-3xl inline-block mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
            <Stethoscope className="w-12 h-12" />
          </div>
          <h2 className="text-3xl font-extrabold mb-4 text-slate-900 dark:text-white">Hospital Staff</h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg font-medium leading-relaxed">Manage patient flow, link pagers, and monitor live metrics.</p>
        </button>
      </div>

      <footer className="mt-20">
        <Button variant="ghost" className="text-slate-400 hover:text-blue-600 font-bold">
          <HelpCircle size={20} className="mr-2" />
          Accessibility Support & Help
        </Button>
      </footer>
    </div>
  );
};

export default RoleSelection;
