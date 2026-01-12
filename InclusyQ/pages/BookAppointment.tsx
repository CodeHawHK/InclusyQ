
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Check, Calendar, User, Building, Clock } from 'lucide-react';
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
    addNotification(`Successfully booked! Your token is ${newToken.number}`);
    setStep(4);
  };

  if (!hospital) return <div>Hospital not found</div>;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-6">
      <div className="max-w-2xl mx-auto">
        <button 
          onClick={() => step > 1 && step < 4 ? setStep(step - 1) : navigate('/patient/search')}
          className="mb-8 flex items-center gap-2 text-gray-600 dark:text-gray-400 font-bold"
        >
          <ArrowLeft size={20} /> {step === 4 ? 'Dashboard' : 'Back'}
        </button>

        {/* Progress Tracker */}
        {step < 4 && (
          <div className="flex justify-between mb-10 relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 dark:bg-gray-800 -translate-y-1/2 z-0"></div>
            {[1, 2, 3].map(i => (
              <div 
                key={i} 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold z-10 transition-colors
                  ${step >= i ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-400'}
                `}
              >
                {step > i ? <Check size={20} /> : i}
              </div>
            ))}
          </div>
        )}

        {/* Step 1: Select Department */}
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-2 dark:text-white">Choose Department</h2>
            <p className="text-gray-500 mb-6">Select the medical field you need assistance with.</p>
            <div className="grid grid-cols-1 gap-4">
              {departments.map(dept => (
                <button 
                  key={dept.id}
                  onClick={() => { setSelectedDept(dept.id); setStep(2); }}
                  className="glass p-6 rounded-3xl text-left hover:ring-2 hover:ring-blue-500 transition-all font-bold text-lg dark:text-white"
                >
                  {dept.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Select Doctor */}
        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-2 dark:text-white">Select Your Doctor</h2>
            <p className="text-gray-500 mb-6">Available specialists in {departments.find(d => d.id === selectedDept)?.name}</p>
            <div className="grid grid-cols-1 gap-4">
              {doctors.map(doc => (
                <button 
                  key={doc.id}
                  onClick={() => { setSelectedDoc(doc.id); setStep(3); }}
                  className="glass p-6 rounded-3xl flex items-center gap-4 hover:ring-2 hover:ring-blue-500 transition-all text-left"
                >
                  <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                    <User size={32} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg dark:text-white">{doc.name}</h3>
                    <p className="text-gray-500 text-sm">{doc.specialty}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Review & Confirm */}
        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-2 dark:text-white">Confirm Booking</h2>
            <p className="text-gray-500 mb-6">Review your appointment details.</p>
            
            <Card className="mb-8 space-y-6">
              <div className="flex items-center gap-4">
                <Building className="text-blue-600" />
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Hospital</p>
                  <p className="font-bold dark:text-white">{hospital.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <User className="text-blue-600" />
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Doctor</p>
                  <p className="font-bold dark:text-white">{DOCTORS.find(d => d.id === selectedDoc)?.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Clock className="text-blue-600" />
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Est. Wait Time</p>
                  <p className="font-bold text-blue-600">Approx. 45 Minutes</p>
                </div>
              </div>
            </Card>

            <Button fullWidth size="xl" onClick={handleConfirm}>
              Confirm and Get Token
            </Button>
            <p className="text-center mt-4 text-sm text-gray-400">
              * By confirming, you agree to our hospital queue policies.
            </p>
          </div>
        )}

        {/* Step 4: Success Message */}
        {step === 4 && (
          <div className="text-center animate-in zoom-in duration-500">
            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check size={48} strokeWidth={4} />
            </div>
            <h2 className="text-3xl font-black mb-2 dark:text-white">Booking Confirmed!</h2>
            <p className="text-gray-500 mb-10">Your digital token has been generated and is now active on your dashboard.</p>
            
            <div className="mb-10">
              <Button size="xl" onClick={() => navigate('/patient/dashboard')}>
                Go to Dashboard
              </Button>
            </div>
            
            <p className="text-amber-600 font-bold bg-amber-50 p-4 rounded-2xl border border-amber-100">
              Tip: You can now link your physical pager device if you are already at the hospital.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookAppointment;
