import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, MapPin, Building, ChevronRight, ExternalLink } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { DEMO_RECOMMENDED_JOBS_DATA } from '../../utils/demoData';

export default function RecommendedJobsCard() {
  const data = DEMO_RECOMMENDED_JOBS_DATA;

  return (
    <Card
      title="AI Recommended Jobs"
      subtitle={`${data.totalMatches} curated roles matching your Skill Twin`}
      icon={Briefcase}
      action={
        <Link
          to="/jobs"
          className="text-xs font-semibold text-brand-400 hover:text-brand-300 inline-flex items-center gap-1 transition-colors"
        >
          <span>View All ({data.totalMatches})</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      }
    >
      <div className="space-y-3">
        {data.jobs.map((job) => (
          <div
            key={job.id}
            className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700/80 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="text-xs font-bold text-slate-100 group-hover:text-brand-300 transition-colors">
                  {job.title}
                </h4>
                <Badge
                  variant={job.matchScore >= 90 ? 'brand' : 'cyan'}
                  size="sm"
                >
                  {job.matchScore}% Match
                </Badge>
              </div>

              <div className="flex items-center gap-3 text-[11px] text-slate-400 flex-wrap">
                <span className="flex items-center gap-1 text-slate-300">
                  <Building className="w-3 h-3 text-slate-500" />
                  {job.company}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-500" />
                  {job.location}
                </span>
                <span>•</span>
                <span className="text-emerald-400 font-medium">{job.salaryRange}</span>
              </div>

              <div className="flex items-center gap-1.5 pt-1">
                {job.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-slate-700/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <Link
              to="/jobs"
              className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium transition-colors self-start sm:self-auto"
            >
              <span>Details</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        ))}
      </div>
    </Card>
  );
}
