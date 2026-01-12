
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, ArrowLeft, ShieldCheck } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { useAppContext } from '../context/AppContext';
import { UserRole } from '../types';

const StaffLogin: React.FC = () => {
  const navigate = useNavigate();
  const { setUser, setRole } = useAppContext();

  const handleStaffLogin = (role: 'Reception' | 'Doctor' | 'Admin') => {
    setUser({ id: 'staff-1', name: `Staff Member`, role });
    setRole(UserRole.STAFF);
    navigate('/staff/dashboard');
  };

  return (
    <div className="min-h-screen bg-indigo-50 dark:bg-gray-950 flex flex-col items-center p-6">
      <div className="w-full max-w-md">
        <button 
          onClick={() => navigate('/')}
          className="mb-8 flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 font-bold"
        >
          <ArrowLeft size={20} /> Back to Selection
        </button>

        <header className="mb-10 text-center">
          <div className="bg-indigo-600 text-white p-3 rounded-2xl inline-block mb-4">
            <ShieldCheck size={40} />
          </div>
          <h1 className="text-3xl font-bold mb-2 dark:text-white">Staff Terminal</h1>
          <p className="text-gray-500 dark:text-gray-400">Secure access for hospital personnel</p>
        </header>

        <Card className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest text-center">Select Your Station</h3>
            <Button variant="secondary" fullWidth size="lg" onClick={() => handleStaffLogin('Reception')}>
              Reception Desk
            </Button>
            <Button variant="secondary" fullWidth size="lg" onClick={() => handleStaffLogin('Doctor')}>
              Doctor Portal
            </Button>
            <Button variant="outline" fullWidth size="lg" onClick={() => handleStaffLogin('Admin')}>
              Administrator
            </Button>
          </div>
        </Card>

        <div className="mt-12 p-4 border border-indigo-200 bg-indigo-50/50 rounded-2xl text-xs text-indigo-700 dark:border-indigo-900/30 dark:bg-indigo-900/10 dark:text-indigo-400">
          <p className="font-bold mb-1">Security Warning:</p>
          <p>Unauthorized access is strictly prohibited. All activities on this terminal are logged and monitored.</p>
        </div>
      </div>
    </div>
  );
};

export default StaffLogin;
