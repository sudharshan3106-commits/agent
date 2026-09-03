import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Award, ChevronRight, Lock } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';

export default function SkillTwinCard() {
  return (
    <Card
      title="AI Skill Twin Model"
      subtitle="Multidimensional competency synthesis across domains"
      icon={Sparkles}
      action={
        <Link
          to="/skill-twin"
          className="text-xs font-semibold text-brand-400 hover:text-brand-300 inline-flex items-center gap-1 transition-colors"
        >
          <span>View Module</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      }
    >
      <div className="flex flex-col items-center justify-center p-8 rounded-2xl bg-gradient-to-b from-slate-900/90 to-brand-950/30 border border-slate-800 text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-brand-950/80 border border-brand-800/60 text-brand-400 flex items-center justify-center">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="text-xl font-bold text-white">Twin Model Vector</span>
            <Badge variant="amber" size="sm">
              Not analyzed yet
            </Badge>
          </div>
          <p className="text-xs text-slate-400 max-w-sm">
            AI Skill Twin analysis will compute your 6-dimensional skill vector in the upcoming AI engine module.
          </p>
        </div>
        <div className="pt-2">
          <Link
            to="/profile"
            className="text-xs text-brand-400 hover:text-brand-300 font-semibold inline-flex items-center gap-1"
          >
            <span>Complete profile to improve twin baseline →</span>
          </Link>
        </div>
      </div>
    </Card>
  );
}
