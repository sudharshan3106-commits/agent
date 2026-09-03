import React from 'react';
import { CheckCircle2, Circle, ArrowRight, Sparkles } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';

export default function ProfileCompletionChecklist({
  breakdown = {},
  onSelectTab,
}) {
  const sections = Object.values(breakdown);
  const completed = sections.filter((s) => s.completed);
  const incomplete = sections.filter((s) => !s.completed);

  return (
    <Card
      title="Profile Completion Checklist"
      subtitle={`${completed.length} of ${sections.length} milestones complete`}
      icon={Sparkles}
    >
      <div className="space-y-4">
        {/* Completed list */}
        {completed.length > 0 && (
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">
              Completed Milestones
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {completed.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab && onSelectTab(item.id)}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-950/20 border border-emerald-900/40 text-left hover:border-emerald-700/60 transition-colors group"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span className="text-xs font-semibold text-slate-200">{item.label}</span>
                  </div>
                  <Badge variant="success" size="sm">
                    +{item.earned}%
                  </Badge>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Incomplete list */}
        {incomplete.length > 0 ? (
          <div className="space-y-1.5 pt-1">
            <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block">
              Pending Actions (Click to Complete)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {incomplete.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab && onSelectTab(item.id)}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-amber-950/20 border border-amber-900/40 text-left hover:border-amber-600/60 transition-all group"
                >
                  <div className="flex items-center gap-2">
                    <Circle className="w-4 h-4 text-amber-400 flex-shrink-0 group-hover:fill-amber-400/20" />
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-amber-300 transition-colors">
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-amber-400">+{item.max}%</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-300 transition-colors" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-800/40 text-xs text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Outstanding! All profile sections are 100% completed.</span>
          </div>
        )}
      </div>
    </Card>
  );
}
