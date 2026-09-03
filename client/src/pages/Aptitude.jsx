import React from 'react';
import { BrainCircuit, Zap, Trophy, Clock, CheckCircle2 } from 'lucide-react';
import ModulePlaceholder from '../components/common/ModulePlaceholder';
import AptitudeScoreCard from '../components/dashboard/AptitudeScoreCard';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import { DEMO_APTITUDE_DATA } from '../utils/demoData';

export default function Aptitude() {
  const data = DEMO_APTITUDE_DATA;

  return (
    <ModulePlaceholder
      moduleName="Aptitude Training & Adaptive Tests"
      icon={BrainCircuit}
      description="Adaptive cognitive problem-solving engine that adjusts difficulty based on your speed, accuracy, and error patterns."
      plannedFeatures={[
        "Computerized Adaptive Testing (CAT) algorithm simulating campus placement criteria",
        "Speed vs Accuracy matrix diagnostics with personalized timing drills",
        "Detailed step-by-step video & markdown solution explanations",
        "Live competitive campus mock leaderboard"
      ]}
      apiEndpoints={[
        { method: 'GET', path: '/api/aptitude/overview', status: 'Scaffolded' },
        { method: 'GET', path: '/api/aptitude/adaptive-test', status: 'Scaffolded' },
        { method: 'POST', path: '/api/aptitude/submit-test', status: 'Scaffolded' }
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AptitudeScoreCard />
        </div>

        <Card title="Test History & Benchmark" icon={Trophy}>
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-slate-400 block mb-1">Recent Test Result</span>
              <p className="text-slate-200 font-semibold">Speed & Quant Challenge #4</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="success" size="sm">Score: 88/100</Badge>
                <span className="text-[11px] text-slate-400">Time: 14m 20s</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-slate-400 block mb-1">Campus Percentile</span>
              <span className="text-emerald-400 font-bold text-base">Top 12% in Batch</span>
            </div>
          </div>
        </Card>
      </div>
    </ModulePlaceholder>
  );
}
