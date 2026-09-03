import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  GraduationCap,
  Briefcase,
  Target,
  ArrowUpRight,
  TrendingUp,
  Activity,
  CheckCircle2,
  RefreshCw,
  Edit3
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import DemoBanner from '../components/common/DemoBanner';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import ProgressBar from '../components/common/ProgressBar';
import { DEMO_USER_PROFILE } from '../utils/demoData';
import { checkBackendHealth } from '../services/api';
import { calculateProfileCompletion } from '../utils/profileCompletion';

// Dashboard Card Components
import UserProfileSummaryCard from '../components/dashboard/UserProfileSummaryCard';
import SkillTwinCard from '../components/dashboard/SkillTwinCard';
import JobReadinessCard from '../components/dashboard/JobReadinessCard';
import SkillGapsCard from '../components/dashboard/SkillGapsCard';
import LearningProgressCard from '../components/dashboard/LearningProgressCard';
import AptitudeScoreCard from '../components/dashboard/AptitudeScoreCard';
import RecommendedJobsCard from '../components/dashboard/RecommendedJobsCard';
import LocationCard from '../components/dashboard/LocationCard';
import CareerMentorCard from '../components/dashboard/CareerMentorCard';

export default function Dashboard() {
  const { user, profileData, isSupabaseConfigured } = useAuth();
  const [backendStatus, setBackendStatus] = useState(null);
  const [isCheckingBackend, setIsCheckingBackend] = useState(false);

  const fetchHealth = async () => {
    setIsCheckingBackend(true);
    const health = await checkBackendHealth();
    setBackendStatus(health);
    setIsCheckingBackend(false);
  };

  useEffect(() => {
    fetchHealth();
  }, []);

  const fullName = profileData?.profile?.full_name || user?.user_metadata?.full_name || DEMO_USER_PROFILE.name;
  const avatarUrl = profileData?.profile?.profile_photo_url || DEMO_USER_PROFILE.avatar;
  const targetRole = profileData?.careerGoals?.target_role || 'Full Stack Developer';
  const education = profileData?.education?.[0];

  const completionStats = calculateProfileCompletion(profileData || {});
  const completionPercentage = completionStats.totalPercentage;

  return (
    <div className="space-y-6">
      {/* Demo / Connectivity Banner */}
      <DemoBanner isConnected={backendStatus?.status === 'ok'} />

      {/* Student Profile Welcome Header */}
      <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-brand-950/90 via-slate-900/90 to-purple-950/70 border border-brand-800/40 relative overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 -mr-8 -mt-8 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="flex items-start sm:items-center gap-4">
            <img
              src={avatarUrl}
              alt={fullName}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border-2 border-brand-500/40 shadow-lg shadow-brand-950"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-display">
                  Welcome back, {fullName}!
                </h2>
                <Badge variant={completionPercentage >= 80 ? 'success' : 'brand'} size="sm">
                  {completionPercentage >= 80 ? 'Verified Profile' : 'Profile Active'}
                </Badge>
              </div>
              <p className="text-xs text-slate-300 flex items-center gap-1.5 flex-wrap">
                <GraduationCap className="w-3.5 h-3.5 text-brand-400" />
                <span>
                  {education?.degree || DEMO_USER_PROFILE.degree} • {education?.institution || DEMO_USER_PROFILE.university}
                </span>
              </p>
              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-emerald-400" />
                <span>
                  Target Career Goal: <strong className="text-slate-200">{targetRole}</strong>
                </span>
              </p>
            </div>
          </div>

          {/* Profile Completion Widget & Live API Status */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Profile Completion Quick Card */}
            <Link
              to="/profile"
              className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-brand-500/40 transition-all flex flex-col justify-center min-w-[200px] group"
            >
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-slate-300 font-semibold group-hover:text-brand-300 transition-colors flex items-center gap-1">
                  <span>Profile Completion</span>
                  <Edit3 className="w-3 h-3 text-slate-500 group-hover:text-brand-400" />
                </span>
                <span className="font-extrabold text-brand-400">{completionPercentage}%</span>
              </div>
              <ProgressBar
                value={completionPercentage}
                color={completionPercentage >= 80 ? 'emerald' : 'brand'}
                height="h-1.5"
              />
            </Link>

            {/* Quick Backend Live Health Badge */}
            <div className="flex items-center justify-between sm:justify-start gap-2 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
              <div className="flex items-center gap-2 text-xs">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    backendStatus?.status === 'ok' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                  }`}
                />
                <span className="text-slate-300 font-medium">
                  {backendStatus?.status === 'ok' ? 'API: Healthy (5000)' : 'API: Connecting...'}
                </span>
              </div>
              <button
                onClick={fetchHealth}
                disabled={isCheckingBackend}
                className="p-1 text-slate-400 hover:text-slate-200 transition-colors"
                title="Refresh backend status"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isCheckingBackend ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Real Verified Student Profile Summary Stats */}
      <UserProfileSummaryCard profileData={profileData || {}} />

      {/* 8 Core Dashboard Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card 1: AI Skill Twin Model */}
        <SkillTwinCard />

        {/* Card 2: Job Readiness */}
        <JobReadinessCard />

        {/* Card 3: Skill Gaps */}
        <SkillGapsCard />

        {/* Card 4: Learning Progress */}
        <LearningProgressCard />

        {/* Card 5: Aptitude Score */}
        <AptitudeScoreCard />

        {/* Card 6: Recommended Jobs */}
        <RecommendedJobsCard />

        {/* Card 7: Preferred Location */}
        <LocationCard />

        {/* Card 8: AI Career Mentor */}
        <CareerMentorCard />
      </div>
    </div>
  );
}
