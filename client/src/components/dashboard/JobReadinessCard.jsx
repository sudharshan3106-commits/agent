import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Target, ChevronRight } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';

export default function JobReadinessCard() {
  return (
    <Card
      title="Job Readiness Score"
      subtitle="Role-specific market compatibility and benchmarking"
      icon={TrendingUp}
      action={
        <Link
          to="/job-readiness"
          className="text-xs font-semibold text-brand-400 hover:text-brand-300 inline-flex items-center gap-1 transition-colors"
        >
          <span>View Module</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      }
    >
      <div className="flex flex-col items-center justify-center p-8 rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950 border border-slate-800 text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-emerald-950/80 border border-emerald-800/60 text-emerald-400 flex items-center justify-center">
          <TrendingUp className="w-6 h-6" />
        </div>
        <div>
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="text-xl font-bold text-white">Job Readiness Index</span>
            <Badge variant="amber" size="sm">
              Not analyzed yet
            </Badge>
          </div>
          <p className="text-xs text-slate-400 max-w-sm">
            Readiness scoring and competitive benchmarking against target job descriptions will be computed in the AI evaluation module.
          </p>
        </div>
      </div>
    </Card>
  );
}
