import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Sparkles,
  Layers,
  Map,
  BrainCircuit,
  Code2,
  BotMessageSquare,
  Briefcase,
  TrendingUp,
  Video,
  FileCheck2,
  Settings,
  ChevronRight,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { DEMO_USER_PROFILE } from '../../utils/demoData';

export const navItems = [
  {
    category: 'Core Twin',
    items: [
      { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, badge: null },
      { name: 'My Profile', path: '/profile', icon: User, badge: null },
      { name: 'AI Skill Twin', path: '/skill-twin', icon: Sparkles, badge: '84 Score' },
      { name: 'Skill Gaps', path: '/skill-gaps', icon: Layers, badge: '4 gaps' },
    ]
  },
  {
    category: 'Learning & Practice',
    items: [
      { name: 'Learning Roadmap', path: '/roadmap', icon: Map, badge: '3 active' },
      { name: 'Aptitude Training', path: '/aptitude', icon: BrainCircuit, badge: '86%' },
      { name: 'Technical Assessments', path: '/assessments', icon: Code2, badge: null },
      { name: 'AI Career Mentor', path: '/chatbot', icon: BotMessageSquare, badge: 'AI' },
    ]
  },
  {
    category: 'Career & Opportunities',
    items: [
      { name: 'Jobs & Matching', path: '/jobs', icon: Briefcase, badge: '24' },
      { name: 'Job Readiness', path: '/job-readiness', icon: TrendingUp, badge: '78%' },
      { name: 'Interview Prep', path: '/interview', icon: Video, badge: 'New' },
      { name: 'Applications', path: '/applications', icon: FileCheck2, badge: null },
    ]
  },
  {
    category: 'System',
    items: [
      { name: 'Settings', path: '/settings', icon: Settings, badge: null },
    ]
  }
];

export default function Sidebar({ onItemClick, isMobile = false }) {
  const { user, profileData } = useAuth();

  const displayName = profileData?.profile?.full_name || user?.user_metadata?.full_name || DEMO_USER_PROFILE.name;
  const displayRole = profileData?.careerGoals?.target_role || DEMO_USER_PROFILE.targetRole;
  const avatarUrl = profileData?.profile?.profile_photo_url || DEMO_USER_PROFILE.avatar;
  const completion = profileData?.profile?.profile_completion || 85;

  return (
    <aside className="flex flex-col h-full bg-slate-900/95 border-r border-slate-800/80 w-64 text-slate-300 select-none">
      {/* Brand Header */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-800/80">
        <div className="p-2.5 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 text-white shadow-md shadow-brand-600/30">
          <GraduationCap className="w-6 h-6" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-slate-100 text-base tracking-tight font-display">AI Skill Twin</span>
            <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-brand-500/20 text-brand-300 border border-brand-500/30">v1.1</span>
          </div>
          <p className="text-[11px] text-slate-400 font-medium">Smart Career Co-Pilot</p>
        </div>
      </div>

      {/* Navigation Groups */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {navItems.map((group, gIdx) => (
          <div key={gIdx} className="space-y-1">
            <h4 className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              {group.category}
            </h4>
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onItemClick}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 group ${
                      isActive
                        ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30 font-semibold'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-2.5">
                        <Icon
                          className={`w-4 h-4 transition-colors ${
                            isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                          }`}
                        />
                        <span>{item.name}</span>
                      </div>
                      {item.badge && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold transition-colors ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : 'bg-slate-800 text-slate-400 border border-slate-700/60 group-hover:border-slate-600'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        ))}
      </div>

      {/* Student Profile Footer Card */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-900/60">
        <NavLink
          to="/profile"
          onClick={onItemClick}
          className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-800/70 transition-colors group"
        >
          <div className="relative">
            <img
              src={avatarUrl}
              alt={displayName}
              className="w-9 h-9 rounded-full object-cover border border-slate-700 group-hover:border-brand-400 transition-colors"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-slate-900" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-slate-200 truncate group-hover:text-white">
              {displayName}
            </p>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-brand-400 font-medium">{completion}% Profile</span>
              <span className="text-[10px] text-slate-500">•</span>
              <p className="text-[11px] text-slate-400 truncate">
                {displayRole}
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-slate-300 transition-colors" />
        </NavLink>
      </div>
    </aside>
  );
}
