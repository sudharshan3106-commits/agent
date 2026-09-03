import React, { useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import {
  Menu,
  Bell,
  Search,
  User,
  Settings,
  LogOut,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { DEMO_USER_PROFILE } from '../../utils/demoData';

const routeTitleMap = {
  '/dashboard': { title: 'Student Career Dashboard', subtitle: 'Real-time overview of your digital skill twin & career trajectory' },
  '/profile': { title: 'My Profile & Education', subtitle: 'Academic history, target roles, and portfolio highlights' },
  '/skill-twin': { title: 'AI Skill Twin Model', subtitle: 'Multidimensional representation of your technical & cognitive capabilities' },
  '/skill-gaps': { title: 'Skill Gap Analysis', subtitle: 'Targeted gaps between your current twin and desired career roles' },
  '/roadmap': { title: 'Personalized Learning Roadmap', subtitle: 'AI-curated milestones, micro-courses, and hands-on projects' },
  '/aptitude': { title: 'Aptitude Training & Adaptive Tests', subtitle: 'Quantitative, logical reasoning, and verbal speed workouts' },
  '/assessments': { title: 'Technical Assessments', subtitle: 'Domain-specific coding tests, algorithms, and practical quizzes' },
  '/chatbot': { title: 'Personal AI Career Mentor', subtitle: 'Chat with your AI advisor for resume advice, mock interviews & guidance' },
  '/jobs': { title: 'Job & Location Matching', subtitle: 'Opportunities aligned with your skill twin vector and preferences' },
  '/job-readiness': { title: 'Job Readiness Prediction', subtitle: 'Predictive readiness scores across market roles and salary tiers' },
  '/interview': { title: 'AI Interview Preparation', subtitle: 'Interactive voice/text mock interviews with real-time feedback' },
  '/applications': { title: 'Job Application Tracker', subtitle: 'Track applications, interviews, offers, and follow-ups in one place' },
  '/settings': { title: 'Account & Platform Settings', subtitle: 'Configure notification preferences, target roles, and API integrations' },
};

export default function Navbar({ onToggleMobileMenu }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, profileData, signOut } = useAuth();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const routeInfo = routeTitleMap[location.pathname] || {
    title: 'AI Skill Twin',
    subtitle: 'Career acceleration platform for engineering students and job seekers',
  };

  const displayName = profileData?.profile?.full_name || user?.user_metadata?.full_name || DEMO_USER_PROFILE.name;
  const displayEmail = user?.email || profileData?.profile?.email || DEMO_USER_PROFILE.email;
  const avatarUrl = profileData?.profile?.profile_photo_url || DEMO_USER_PROFILE.avatar;

  const handleLogout = async () => {
    setShowProfileMenu(false);
    await signOut();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800/80 px-4 sm:px-6 py-3">
      <div className="flex items-center justify-between gap-4">
        {/* Left Side: Mobile Menu Button + Page Titles */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            className="md:hidden p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <h1 className="text-base sm:text-lg font-bold text-slate-100 leading-tight">
              {routeInfo.title}
            </h1>
            <p className="hidden sm:block text-xs text-slate-400">
              {routeInfo.subtitle}
            </p>
          </div>
        </div>

        {/* Right Side: Quick Actions, Notification, Profile Dropdown */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick AI Advisor CTA */}
          <Link
            to="/chatbot"
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-brand-600/30 to-purple-600/30 border border-brand-500/40 text-brand-300 hover:text-white text-xs font-medium transition-all hover:bg-brand-600/40"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-400 animate-pulse" />
            <span>Ask Career AI</span>
          </Link>

          {/* Notifications Trigger */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfileMenu(false);
              }}
              className="relative p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-500 ring-2 ring-slate-900" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="font-semibold text-xs text-slate-200">Notifications</span>
                  <span className="text-[10px] text-brand-400 font-medium cursor-pointer">Mark all as read</span>
                </div>
                <div className="py-2 space-y-3">
                  <div className="flex gap-3 text-xs">
                    <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 h-fit mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-slate-200 font-medium">Database Synced</p>
                      <p className="text-slate-400 text-[11px]">Your profile information is updated and backed by Supabase.</p>
                      <span className="text-[10px] text-slate-500">Just now</span>
                    </div>
                  </div>
                  <div className="flex gap-3 text-xs">
                    <div className="p-1.5 rounded-lg bg-brand-500/10 text-brand-400 h-fit mt-0.5">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-slate-200 font-medium">3 New Matching Jobs Found</p>
                      <p className="text-slate-400 text-[11px]">Junior Full-Stack Engineer roles open in Bangalore.</p>
                      <span className="text-[10px] text-slate-500">Yesterday</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Profile Menu Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowProfileMenu(!showProfileMenu);
                setShowNotifications(false);
              }}
              className="flex items-center gap-2 p-1 pl-1.5 rounded-xl hover:bg-slate-800/80 transition-colors border border-slate-800"
            >
              <img
                src={avatarUrl}
                alt={displayName}
                className="w-7 h-7 rounded-full object-cover border border-slate-700"
              />
              <span className="hidden sm:block text-xs font-medium text-slate-200">
                {displayName.split(' ')[0]}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-3 py-2 border-b border-slate-800 mb-1">
                  <p className="text-xs font-semibold text-slate-200">{displayName}</p>
                  <p className="text-[11px] text-slate-400 truncate">{displayEmail}</p>
                </div>

                <Link
                  to="/profile"
                  onClick={() => setShowProfileMenu(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-slate-800"
                >
                  <User className="w-4 h-4 text-slate-400" />
                  <span>My Profile</span>
                </Link>

                <Link
                  to="/settings"
                  onClick={() => setShowProfileMenu(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-slate-800"
                >
                  <Settings className="w-4 h-4 text-slate-400" />
                  <span>Settings</span>
                </Link>

                <div className="border-t border-slate-800 my-1 pt-1">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-rose-400 hover:bg-rose-950/40 hover:text-rose-300"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
