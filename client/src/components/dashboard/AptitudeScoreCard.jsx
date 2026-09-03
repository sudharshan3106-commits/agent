import React from 'react';
import { Link } from 'react-router-dom';
import { BrainCircuit, ChevronRight } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';

export default function AptitudeScoreCard() {
  return (
    <Card
      title="Aptitude & Cognitive Workouts"
      subtitle="Quantitative, logical reasoning, and verbal agility"
      icon={BrainCircuit}
      action={
        <Link
          to="/aptitude"
          className="text-xs font-semibold text-brand-400 hover:text-brand-300 inline-flex items-center gap-1 transition-colors"
        >
          <span>Aptitude Hub</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      }
    >
      <div className="flex flex-col items-center justify-center p-8 rounded-2xl bg-gradient-to-b from-slate-900/90 to-purple-950/20 border border-slate-800 text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-purple-950/80 border border-purple-800/60 text-purple-400 flex items-center justify-center">
          <BrainCircuit className="w-6 h-6" />
        </div>
        <div>
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="text-xl font-bold text-white">Cognitive Benchmark</span>
            <Badge variant="amber" size="sm">
              Not analyzed yet
            </Badge>
          </div>
          <p className="text-xs text-slate-400 max-w-sm">
            Adaptive test workouts and speed metrics will become available in the Aptitude training module.
          </p>
        </div>
      </div>
    </Card>
  );
}
