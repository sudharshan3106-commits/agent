import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Layout
import DashboardLayout from './layouts/DashboardLayout';

// Standalone Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

// Dashboard Module Pages
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import SkillTwin from './pages/SkillTwin';
import SkillGaps from './pages/SkillGaps';
import Roadmap from './pages/Roadmap';
import Aptitude from './pages/Aptitude';
import Assessments from './pages/Assessments';
import Chatbot from './pages/Chatbot';
import Jobs from './pages/Jobs';
import JobReadiness from './pages/JobReadiness';
import Interview from './pages/Interview';
import Applications from './pages/Applications';
import Settings from './pages/Settings';

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public Landing & Authentication */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Protected Dashboard Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/skill-twin" element={<SkillTwin />} />
            <Route path="/skill-gaps" element={<SkillGaps />} />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/aptitude" element={<Aptitude />} />
            <Route path="/assessments" element={<Assessments />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/job-readiness" element={<JobReadiness />} />
            <Route path="/interview" element={<Interview />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Route>

        {/* Catch-all fallback redirect */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AuthProvider>
  );
}
