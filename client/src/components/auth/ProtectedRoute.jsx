import React from 'react';
import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { GraduationCap } from 'lucide-react';

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-100">
        <div className="p-4 rounded-2xl bg-brand-600/20 border border-brand-500/30 text-brand-400 animate-pulse mb-4">
          <GraduationCap className="w-10 h-10" />
        </div>
        <div className="w-48 h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-brand-500 rounded-full animate-indeterminate" />
        </div>
        <p className="text-xs text-slate-400 mt-3 font-medium">Authenticating Skill Twin session...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redirect unauthenticated user to login, preserving intended route
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
