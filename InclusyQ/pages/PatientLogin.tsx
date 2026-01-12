
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, UserPlus, ArrowLeft, Play } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { useAppContext } from '../context/AppContext';

const PatientLogin: React.FC = () => {
  const navigate = useNavigate();
  const { setUser } = useAppContext();
  const [loading, setLoading] = useState(false);

  const handleDemoLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setUser({ id: 'demo-p', name: 'Jane Smith', email: 'jane@example.com' });
      navigate('/patient/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col items-center p-6">
      <div className="w-full max-w-md">
        <button 
          onClick={() => navigate('/')}
          className="mb-8 flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 font-medium"
        >
          <ArrowLeft size={20} /> Back to selection
        </button>

        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold mb-2 dark:text-white">Patient Portal</h1>
          <p className="text-gray-500 dark:text-gray-400">Access your digital tokens and appointments</p>
        </header>

        <Card className="space-y-6">
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 ml-1">Phone Number / ID</label>
              <input 
                type="text" 
                placeholder="Enter your registered number" 
                className="w-full px-5 py-3.5 rounded-2xl border-2 border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 focus:border-blue-500 focus:ring-0 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 ml-1">Pin / Password</label>
              <input 
                type="password" 
                placeholder="••••" 
                className="w-full px-5 py-3.5 rounded-2xl border-2 border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 focus:border-blue-500 focus:ring-0 transition-colors"
              />
            </div>
            <Button fullWidth size="lg">
              <LogIn className="mr-2" size={20} /> Login
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-gray-200 dark:border-gray-800"></span></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white dark:bg-gray-900 px-2 text-gray-500">Or</span></div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <Button variant="secondary" fullWidth size="lg" onClick={handleDemoLogin} disabled={loading}>
              {loading ? "Joining..." : <> <Play className="mr-2" size={20} /> Demo with Guest Mode </>}
            </Button>
            <Link to="/patient/register" className="w-full">
              <Button variant="outline" fullWidth size="lg">
                <UserPlus className="mr-2" size={20} /> Create New Account
              </Button>
            </Link>
          </div>
        </Card>

        <p className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          Trouble logging in? <button className="text-blue-600 font-bold hover:underline">Contact Support</button>
        </p>
      </div>
    </div>
  );
};

export default PatientLogin;
