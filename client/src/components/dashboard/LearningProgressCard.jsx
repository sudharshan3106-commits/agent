import React from 'react';
import { Link } from 'react-router-dom';
import { Map, Flame, PlayCircle, ChevronRight, BookOpen } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import ProgressBar from '../common/ProgressBar';
import { DEMO_LEARNING_PROGRESS_DATA } from '../../utils/demoData';

export default function LearningProgressCard() {
  const data = DEMO_LEARNING_PROGRESS_DATA;

  return (
    <Card
      title="Learning Roadmap Progress"
      subtitle={`${data.completedHoursThisWeek} of ${data.weeklyGoalHours} hrs completed this week`}
      icon={Map}
      action={
        <div className="flex items-center gap-2">
          <Badge variant="amber" size="sm">
            <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            {data.activeStreakDays} Day Streak
          </Badge>
        </div>
      }
    >
      <div className="space-y-3.5">
        {data.activeRoadmaps.map((item) => (
          <div
            key={item.id}
            className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2 hover:border-slate-700/80 transition-colors"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="text-xs font-semibold text-slate-200 leading-snug">{item.title}</h4>
                <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                  <span className="text-brand-400 font-medium">{item.completedModules}/{item.totalModules} modules</span>
                  <span>•</span>
                  <span>Next: {item.nextLesson}</span>
                </p>
              </div>
              <span className="text-xs font-bold text-slate-200">{item.progress}%</span>
            </div>

            <ProgressBar
              value={item.progress}
              color={item.progress > 80 ? 'emerald' : item.progress > 50 ? 'brand' : 'amber'}
              height="h-1.5"
            />
          </div>
        ))}

        <div className="pt-1 flex items-center justify-between">
          <Link
            to="/roadmap"
            className="text-xs text-brand-400 hover:text-brand-300 font-semibold inline-flex items-center gap-1"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Open Interactive Roadmap</span>
            <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </Card>
  );
}
