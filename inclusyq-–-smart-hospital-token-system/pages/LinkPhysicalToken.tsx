
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Smartphone, Camera, ArrowLeft, CheckCircle2, Search } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

const LinkPhysicalToken: React.FC = () => {
  const navigate = useNavigate();
  const [deviceId, setDeviceId] = useState('');
  const [isLinking, setIsLinking] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleLink = () => {
    if (!deviceId) return;
    setIsLinking(true);
    setTimeout(() => {
      setIsLinking(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-6 flex flex-col items-center">
      <div className="w-full max-w-xl">
        <button 
          onClick={() => navigate('/staff/dashboard')}
          className="mb-8 flex items-center gap-2 text-gray-600 dark:text-gray-400 font-bold"
        >
          <ArrowLeft size={20} /> Back to Dashboard
        </button>

        {!isSuccess ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <header className="mb-10 text-center">
              <div className="bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 p-4 rounded-3xl inline-block mb-4">
                <Smartphone size={48} />
              </div>
              <h1 className="text-3xl font-black dark:text-white">Link Device</h1>
              <p className="text-gray-500">Connect a physical pager to a patient's digital token.</p>
            </header>

            <Card className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button className="flex flex-col items-center gap-4 p-6 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl hover:border-indigo-500 hover:bg-indigo-50/50 transition-all group">
                  <div className="bg-indigo-50 dark:bg-indigo-900 group-hover:bg-indigo-100 p-4 rounded-2xl text-indigo-600">
                    <Camera size={32} />
                  </div>
                  <span className="font-bold dark:text-white">Scan QR Code</span>
                </button>
                <div className="flex flex-col gap-4">
                  <label className="text-sm font-bold text-gray-400 uppercase">Manual Entry</label>
                  <input 
                    type="text" 
                    placeholder="Enter Device ID"
                    value={deviceId}
                    onChange={(e) => setDeviceId(e.target.value)}
                    className="w-full p-4 rounded-2xl glass border-2 border-transparent focus:border-indigo-500 focus:outline-none font-bold"
                  />
                  <div className="relative">
                    <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="text" 
                      placeholder="Find Token/Patient"
                      className="w-full p-4 rounded-2xl glass border-2 border-transparent focus:border-indigo-500 focus:outline-none font-bold"
                    />
                  </div>
                </div>
              </div>

              <Button 
                fullWidth 
                size="xl" 
                disabled={!deviceId || isLinking}
                onClick={handleLink}
              >
                {isLinking ? "Syncing..." : "Link Now"}
              </Button>
            </Card>
          </div>
        ) : (
          <div className="text-center animate-in zoom-in duration-500 py-20">
            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={56} />
            </div>
            <h1 className="text-4xl font-black mb-4 dark:text-white">Linked Successfully!</h1>
            <p className="text-gray-500 text-lg mb-10">Pager #{deviceId} is now synchronized with Token C-104. The patient can now wait comfortably.</p>
            <div className="flex flex-col gap-4">
              <Button size="xl" onClick={() => { setIsSuccess(false); setDeviceId(''); }}>
                Link Another Device
              </Button>
              <Button variant="ghost" onClick={() => navigate('/staff/dashboard')}>
                Return to Dashboard
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LinkPhysicalToken;
