
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Check, User, Building, Clock, Heart, Shield } from 'lucide-react';
import { HOSPITALS, DEPARTMENTS, DOCTORS } from '../mock-data/mockData';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { useAppContext } from '../context/AppContext';
import { TokenStatus } from '../types';

const BookAppointment: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const { setActiveToken, addNotification } = useAppContext();
  
  const hospitalId = searchParams.get('hospitalId');
  const [step, setStep] = useState(1);
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedDoc, setSelectedDoc] = useState('');

  const hospital = HOSPITALS.find(h => h.id === hospitalId);
  const departments = DEPARTMENTS.filter(d => d.hospitalId === hospitalId);
  const doctors = DOCTORS.filter(d => d.departmentId === selectedDept);

  const handleConfirm = () => {
    const doctor = DOCTORS.find(d => d.id === selectedDoc);
    const dept = DEPARTMENTS.find(d => d.id === selectedDept);
    
    const newToken = {
      id: Math.random().toString(36).substr(2, 9),
      number: 'T-' + Math.floor(100 + Math.random() * 900),
      patientName: 'Jane Smith',
      hospitalName: hospital?.name || '',
      doctorName: doctor?.name || '',
      department: dept?.name || '',
      estimatedWait: 45,
      status: TokenStatus.WAITING,
      position: 8
    };

    setActiveToken(newToken);
    addNotification(`Booking Successful! Your token: ${newToken.number}`);
    setStep(4);
  };

  if (!hospital) return <div className="p-10 text-center font-bold">Hospital not found</div>;

  return (
    <div className="min-h-screen bg-[#f0f7ff] dark:bg-slate-950 p-6 flex flex-col items-center">
      <div className="w-full max-w-2xl">
        <button 
          onClick={() => step > 1 && step < 4 ? setStep(step - 1) : navigate('/patient/search')}
          className="mb-8 flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold transition-colors"
        >
          <ArrowLeft size={20} /> {step === 4 ? 'Dashboard' : 'Back'}
        </button>

        {/* Improved Progress Tracker */}
        {step < 4 && (
          <div className="flex justify-between mb-12 relative px-4">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-white dark:bg-slate-800 -translate-y-1/2 z-0 rounded-full"></div>
            <div className="absolute top-1/2 left-0 h-1 bg-blue-600 -translate-y-1/2 z-0 rounded-full transition-all duration-500" style={{ width: `${((step - 1) / 2) * 100}%` }}></div>
            {[1, 2, 3].map(i => (
              <div 
                key={i} 
                className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black z-10 transition-all duration-300 shadow-md
                  ${step >= i ? 'bg-blue-600 text-white scale-110' : 'bg-white text-slate-300'}
                `}
              >
                {step > i ? <Check size={24} strokeWidth={3} /> : i}
              </div>
            ))}
          </div>
        )}

        {/* Step 1: Select Department */}
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-black mb-2 dark:text-white tracking-tight">Select Department</h2>
            <p className="text-slate-500 mb-8 font-medium">Which specialty do you need to visit today?</p>
            <div className="grid grid-cols-1 gap-4">
              {departments.map(dept => (
                <button 
                  key={dept.id}
                  onClick={() => { setSelectedDept(dept.id); setStep(2); }}
                  className="bg-white p-8 rounded-[2rem] text-left border-2 border-transparent hover:border-blue-400 hover:shadow-xl hover:shadow-blue-100 transition-all group"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-xl text-slate-800 group-hover:text-blue-600">{dept.name}</span>
                    <Heart size={20} className="text-blue-100 group-hover:text-blue-500 transition-colors" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Select Doctor */}
        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-black mb-2 dark:text-white tracking-tight">Choose Your Specialist</h2>
            <p className="text-slate-500 mb-8 font-medium">Expert care from qualified professionals.</p>
            <div className="grid grid-cols-1 gap-4">
              {doctors.map(doc => (
                <button 
                  key={doc.id}
                  onClick={() => { setSelectedDoc(doc.id); setStep(3); }}
                  className="bg-white p-6 rounded-[2.5rem] flex items-center gap-6 border-2 border-transparent hover:border-blue-400 hover:shadow-xl hover:shadow-blue-100 transition-all text-left"
                >
                  <div className="w-20 h-20 rounded-3xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0 font-black text-2xl shadow-inner">
                    {doc.name.split(' ').pop()?.[0]}
                  </div>
                  <div>
                    <h3 className="font-black text-xl text-slate-900">{doc.name}</h3>
                    <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">{doc.specialty}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-black mb-2 dark:text-white tracking-tight">Confirm Appointment</h2>
            <p className="text-slate-500 mb-8 font-medium">Please review the details of your visit.</p>
            
            <Card className="mb-8 border-none shadow-2xl shadow-blue-100/50">
              <div className="space-y-8">
                <div className="flex items-center gap-5">
                  <div className="p-3 bg-blue-50 rounded-2xl text-blue-600"><Building /></div>
                  <div>
                    <p className="text-xs text-slate-400 font-black uppercase tracking-widest">Facility</p>
                    <p className="font-black text-lg text-slate-900">{hospital.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="p-3 bg-blue-50 rounded-2xl text-blue-600"><User /></div>
                  <div>
                    <p className="text-xs text-slate-400 font-black uppercase tracking-widest">Physician</p>
                    <p className="font-black text-lg text-slate-900">{DOCTORS.find(d => d.id === selectedDoc)?.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="p-3 bg-blue-50 rounded-2xl text-blue-600"><Clock /></div>
                  <div>
                    <p className="text-xs text-slate-400 font-black uppercase tracking-widest">Expected Wait</p>
                    <p className="font-black text-lg text-blue-600">~45 Minutes</p>
                  </div>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl flex items-center gap-3 border border-slate-100">
                  <Shield size={18} className="text-slate-400" />
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">Your data is secured under the InclusyQ Patient Protection Protocol.</p>
                </div>
              </div>
            </Card>

            <Button fullWidth size="xl" onClick={handleConfirm} className="shadow-2xl shadow-blue-200">
              Confirm & Generate Token
            </Button>
          </div>
        )}

        {/* Step 4: Success */}
        {step === 4 && (
          <div className="text-center animate-in zoom-in duration-500 py-10">
            <div className="w-32 h-32 bg-green-50 text-green-600 rounded-[3rem] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-green-100">
              <Check size={64} strokeWidth={4} />
            </div>
            <h2 className="text-4xl font-black mb-4 dark:text-white tracking-tight">Registration Complete!</h2>
            <p className="text-slate-500 mb-12 text-lg font-medium">Your live token has been added to your dashboard. You will receive a notification 10 minutes before your turn.</p>
            
            <div className="flex flex-col gap-4 max-w-sm mx-auto">
              <Button size="xl" onClick={() => navigate('/patient/dashboard')}>
                View My Token
              </Button>
              <Button variant="ghost" className="font-bold text-slate-400" onClick={() => navigate('/patient/search')}>
                Book Another
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookAppointment;
