
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';

// Pages
import RoleSelection from './pages/RoleSelection';
import PatientLogin from './pages/PatientLogin';
import PatientDashboard from './pages/PatientDashboard';
import HospitalSearch from './pages/HospitalSearch';
import BookAppointment from './pages/BookAppointment';
import StaffLogin from './pages/StaffLogin';
import StaffDashboard from './pages/StaffDashboard';
import LinkPhysicalToken from './pages/LinkPhysicalToken';

// Guard Component using Navigate
const ProtectedRoute: React.FC<{ children: React.ReactNode; allowedRole: string }> = ({ children, allowedRole }) => {
  const { role } = useAppContext();
  if (!role || (allowedRole && role !== allowedRole)) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Root Selection */}
      <Route path="/" element={<RoleSelection />} />
      
      {/* Patient Auth */}
      <Route path="/patient/login" element={<PatientLogin />} />
      <Route path="/patient/register" element={<PatientLogin />} />
      
      {/* Patient Portal */}
      <Route path="/patient/dashboard" element={
        <ProtectedRoute allowedRole="PATIENT">
          <PatientDashboard />
        </ProtectedRoute>
      } />
      <Route path="/patient/search" element={
        <ProtectedRoute allowedRole="PATIENT">
          <HospitalSearch />
        </ProtectedRoute>
      } />
      <Route path="/patient/book-appointment" element={
        <ProtectedRoute allowedRole="PATIENT">
          <BookAppointment />
        </ProtectedRoute>
      } />

      {/* Staff Auth */}
      <Route path="/staff/login" element={<StaffLogin />} />
      
      {/* Staff Terminal */}
      <Route path="/staff/dashboard" element={
        <ProtectedRoute allowedRole="STAFF">
          <StaffDashboard view="dashboard" />
        </ProtectedRoute>
      } />
      <Route path="/staff/queue" element={
        <ProtectedRoute allowedRole="STAFF">
          <StaffDashboard view="queue" />
        </ProtectedRoute>
      } />
      <Route path="/staff/link-physical-token" element={
        <ProtectedRoute allowedRole="STAFF">
          <LinkPhysicalToken />
        </ProtectedRoute>
      } />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
};

export default App;
