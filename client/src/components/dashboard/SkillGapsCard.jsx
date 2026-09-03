import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, AlertTriangle, Clock, ArrowRight, ChevronRight, PlusCircle } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { DEMO_SKILL_GAPS_DATA } from '../../utils/demoData';

export default function SkillGapsCard() {
  const data = DEMO_SKILL_GAPS_DATA;

  return (
    <Card
      title="Skill Gaps Detected"
      subtitle={`${data.totalGapsIdentified} gaps need closing for target readiness`}
      icon={Layers}
      action={
        <Link
          to="/skill-gaps"
          className="text-xs font-semibold text-brand-400 hover:text-brand-300 inline-flex items-center gap-1 transition-colors"
        >
          <span>View All</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      }
    >
      <div className="space-y-3">
        {data.gaps.slice(0, 3).map((gap) => (
          <div
            key={gap.id}
            className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-200 text-xs">{gap.skill}</span>
                <Badge
                  variant={gap.priority === 'High' ? 'danger' : 'warning'}
                  size="sm"
                >
                  {gap.priority} Priority
                </Badge>
              </div>
              <div className="flex items-center gap-3 text-[11px] text-slate-400">
                <span className="text-slate-300">{gap.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1 text-slate-400">
                  <Clock className="w-3 h-3 text-slate-500" />
                  ~{gap.estimatedHoursToClose} hrs
                </span>
                <span>•</span>
                <span className="text-emerald-400 font-medium">{gap.impactOnReadiness}</span>
              </div>
            </div>

            <Link
              to="/roadmap"
              className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-brand-950/70 hover:bg-brand-900/80 text-brand-300 border border-brand-800/60 text-xs font-medium transition-colors self-start sm:self-auto"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Bridge Gap</span>
            </Link>
          </div>
        ))}
      </div>
    </Card>
  );
}
