
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, ChevronRight, Activity, ArrowLeft } from 'lucide-react';
import { HOSPITALS } from '../mock-data/mockData';
import { Card } from '../components/common/Card';
import { QueueLoad } from '../types';

const HospitalSearch: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredHospitals = HOSPITALS.filter(h => 
    h.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    h.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    h.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getLoadColor = (load: QueueLoad) => {
    switch(load) {
      case QueueLoad.LOW: return 'text-green-600 bg-green-50 border-green-100';
      case QueueLoad.MEDIUM: return 'text-amber-600 bg-amber-50 border-amber-100';
      case QueueLoad.HIGH: return 'text-red-600 bg-red-50 border-red-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f7ff] dark:bg-slate-950 p-6 pb-20">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => navigate('/patient/dashboard')}
          className="mb-8 flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold transition-colors"
        >
          <ArrowLeft size={20} /> Back to Dashboard
        </button>

        <header className="mb-10 text-center">
          <h1 className="text-4xl font-black mb-4 dark:text-white tracking-tight">Search Facilities</h1>
          <p className="text-slate-500 mb-8 font-medium">Find the best care nearby with real-time queue data.</p>
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-blue-400" size={24} />
            <input 
              type="text"
              placeholder="Search hospitals, specialties, or locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-16 pr-8 py-5 rounded-[2.5rem] bg-white border-2 border-transparent focus:border-blue-200 focus:outline-none text-lg shadow-xl shadow-blue-100/50 transition-all"
            />
          </div>
        </header>

        <div className="space-y-6">
          {filteredHospitals.map(hospital => (
            <Card 
              key={hospital.id} 
              hoverable 
              onClick={() => navigate(`/patient/book-appointment?hospitalId=${hospital.id}`)}
              className="flex flex-col sm:flex-row items-center gap-6 p-6 border-white"
            >
              <div className="w-full sm:w-32 h-32 rounded-[2rem] overflow-hidden shadow-inner bg-slate-100 shrink-0">
                <img 
                  src={hospital.imageUrl} 
                  alt={hospital.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0 text-center sm:text-left">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-black text-2xl truncate text-slate-900 dark:text-white">{hospital.name}</h3>
                  <ChevronRight size={24} className="text-blue-200 hidden sm:block" />
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 text-slate-400 font-bold text-sm mb-4">
                  <MapPin size={16} className="text-blue-500" />
                  <span>{hospital.location}</span>
                </div>
                <div className="flex flex-wrap justify-center sm:justify-start gap-2 mb-4">
                  {hospital.specialties.map(s => (
                    <span key={s} className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-black rounded-xl uppercase tracking-wider">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-3">
                  <span className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-black border uppercase tracking-widest ${getLoadColor(hospital.queueLoad)}`}>
                    <Activity size={14} />
                    {hospital.queueLoad} Load
                  </span>
                </div>
              </div>
            </Card>
          ))}

          {filteredHospitals.length === 0 && (
            <div className="text-center py-24 opacity-50 bg-white/50 rounded-[3.5rem] border-2 border-dashed border-blue-100">
              <Search size={64} className="mx-auto mb-6 text-blue-200" />
              <p className="text-2xl font-black text-slate-800">No results found</p>
              <p className="font-medium text-slate-500">Try a different search or location.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HospitalSearch;
