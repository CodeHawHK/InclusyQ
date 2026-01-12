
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
      case QueueLoad.LOW: return 'text-green-600 bg-green-50';
      case QueueLoad.MEDIUM: return 'text-amber-600 bg-amber-50';
      case QueueLoad.HIGH: return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-6 pb-20">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => navigate('/patient/dashboard')}
          className="mb-6 flex items-center gap-2 text-gray-600 dark:text-gray-400 font-bold"
        >
          <ArrowLeft size={20} /> Dashboard
        </button>

        <header className="mb-8">
          <h1 className="text-3xl font-black mb-6 dark:text-white">Find a Hospital</h1>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
            <input 
              type="text"
              placeholder="Search by name, specialty, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-5 rounded-[2rem] glass border-2 border-transparent focus:border-blue-500 focus:outline-none text-lg shadow-sm"
            />
          </div>
        </header>

        <div className="space-y-4">
          {filteredHospitals.map(hospital => (
            <Card 
              key={hospital.id} 
              hoverable 
              onClick={() => navigate(`/patient/book-appointment?hospitalId=${hospital.id}`)}
              className="flex items-center gap-4 p-4"
            >
              <img 
                src={hospital.imageUrl} 
                alt={hospital.name} 
                className="w-24 h-24 rounded-2xl object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-xl truncate dark:text-white">{hospital.name}</h3>
                  <ChevronRight size={20} className="text-gray-300" />
                </div>
                <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 text-sm mb-2">
                  <MapPin size={14} />
                  <span>{hospital.location}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-3">
                  {hospital.specialties.slice(0, 3).map(s => (
                    <span key={s} className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-lg">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <span className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${getLoadColor(hospital.queueLoad)}`}>
                    <Activity size={12} />
                    Queue Load: {hospital.queueLoad}
                  </span>
                </div>
              </div>
            </Card>
          ))}

          {filteredHospitals.length === 0 && (
            <div className="text-center py-20 opacity-50">
              <Search size={48} className="mx-auto mb-4" />
              <p className="text-xl font-bold">No hospitals found</p>
              <p>Try adjusting your search terms</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HospitalSearch;
