import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  FolderGit2,
  Award,
  Target,
  MapPin,
  FileText,
  CheckCircle2,
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';

export default function UserProfileSummaryCard({
  profileData = {},
}) {
  const {
    profile = {},
    skills = [],
    projects = [],
    certifications = [],
    careerGoals = {},
    jobPreferences = {},
  } = profileData;

  const hasResume = Boolean(profile.resume_filename || profile.resume_url);
  const preferredLocs = Array.isArray(jobPreferences?.preferred_locations) && jobPreferences.preferred_locations.length > 0
    ? jobPreferences.preferred_locations
    : ['Bangalore', 'Chennai', 'Remote'];

  const targetRole = careerGoals?.target_role || 'Full Stack Developer';

  return (
    <Card
      title="Live Student Profile & Portfolio Summary"
      subtitle="Real-time verified records synchronized from your Supabase profile"
      icon={CheckCircle2}
      glow={true}
      action={
        <Link
          to="/profile"
          className="text-xs font-semibold text-brand-400 hover:text-brand-300 inline-flex items-center gap-1 transition-colors"
        >
          <span>Manage Profile</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      }
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Skills count */}
        <Link
          to="/profile"
          className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-brand-500/40 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[11px] font-semibold">Skills</span>
            <Sparkles className="w-4 h-4 text-brand-400" />
          </div>
          <span className="text-xl font-bold text-white">{skills.length}</span>
          <span className="text-[10px] text-slate-500 mt-1">Verified entries</span>
        </Link>

        {/* Projects count */}
        <Link
          to="/profile"
          className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-brand-500/40 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[11px] font-semibold">Projects</span>
            <FolderGit2 className="w-4 h-4 text-indigo-400" />
          </div>
          <span className="text-xl font-bold text-white">{projects.length}</span>
          <span className="text-[10px] text-slate-500 mt-1">Portfolio builds</span>
        </Link>

        {/* Certifications count */}
        <Link
          to="/profile"
          className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-brand-500/40 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[11px] font-semibold">Certifications</span>
            <Award className="w-4 h-4 text-amber-400" />
          </div>
          <span className="text-xl font-bold text-white">{certifications.length}</span>
          <span className="text-[10px] text-slate-500 mt-1">Credentials</span>
        </Link>

        {/* Career Goal */}
        <Link
          to="/profile"
          className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-brand-500/40 transition-all flex flex-col justify-between sm:col-span-1"
        >
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[11px] font-semibold">Career Goal</span>
            <Target className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-xs font-bold text-slate-100 truncate">{targetRole}</span>
          <span className="text-[10px] text-slate-500 mt-1 truncate">{careerGoals?.target_industry || 'Tech'}</span>
        </Link>

        {/* Preferred Locations */}
        <Link
          to="/profile"
          className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-brand-500/40 transition-all flex flex-col justify-between sm:col-span-1"
        >
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[11px] font-semibold">Locations</span>
            <MapPin className="w-4 h-4 text-cyan-400" />
          </div>
          <span className="text-xs font-bold text-slate-100 truncate">
            {preferredLocs.slice(0, 2).join(', ')}
            {preferredLocs.length > 2 ? ` +${preferredLocs.length - 2}` : ''}
          </span>
          <span className="text-[10px] text-slate-500 mt-1 capitalize">{jobPreferences?.work_mode || 'Hybrid'}</span>
        </Link>

        {/* Resume Status */}
        <Link
          to="/profile"
          className={`p-3.5 rounded-xl border transition-all flex flex-col justify-between ${
            hasResume
              ? 'bg-emerald-950/20 border-emerald-800/40 hover:border-emerald-700/60'
              : 'bg-amber-950/20 border-amber-800/40 hover:border-amber-700/60'
          }`}
        >
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[11px] font-semibold">Resume</span>
            <FileText className={`w-4 h-4 ${hasResume ? 'text-emerald-400' : 'text-amber-400'}`} />
          </div>
          <div className="flex items-center gap-1.5">
            <Badge variant={hasResume ? 'success' : 'amber'} size="sm">
              {hasResume ? 'Uploaded' : 'Pending'}
            </Badge>
          </div>
          <span className="text-[10px] text-slate-400 mt-1 truncate">
            {hasResume ? profile.resume_filename : 'Upload in profile'}
          </span>
        </Link>
      </div>
    </Card>
  );
}
