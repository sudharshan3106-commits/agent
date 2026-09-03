import React from 'react';
import { Layers, AlertCircle, PlusCircle, Sparkles, Clock, Target } from 'lucide-react';
import ModulePlaceholder from '../components/common/ModulePlaceholder';
import SkillGapsCard from '../components/dashboard/SkillGapsCard';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import { DEMO_SKILL_GAPS_DATA } from '../utils/demoData';

export default function SkillGaps() {
  const data = DEMO_SKILL_GAPS_DATA;

  return (
    <ModulePlaceholder
      moduleName="Skill Gap Analysis"
      icon={Layers}
      description="Identifies specific technical and cognitive gaps by cross-referencing your Skill Twin with verified industry job postings."
      plannedFeatures={[
        "Target Role Benchmark: Compares your vector against 10,000+ real job requisitions",
        "Severity Ranking: Classifies missing competencies as Blockers vs Preferred bonuses",
        "Automated Bridge Generation: Converts gaps directly into custom roadmap milestones",
        "Peer Gap Benchmarking: Highlights what top applicants in your cohort know"
      ]}
      apiEndpoints={[
        { method: 'GET', path: '/api/skills/gaps', status: 'Scaffolded' },
        { method: 'POST', path: '/api/roadmap/generate', status: 'Scaffolded' }
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SkillGapsCard />
        </div>

        <Card title="Gap Resolution Summary" icon={Target}>
          <div className="space-y-4 text-xs">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-slate-400 block mb-1">Total Gap Deficit</span>
              <span className="text-xl font-bold text-white">~33 Study Hours</span>
            </div>
            <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-900/50">
              <span className="text-emerald-400 font-semibold block mb-1">Potential Score Boost</span>
              <span className="text-slate-200">+17% Target Role Readiness upon completion</span>
            </div>
          </div>
        </Card>
      </div>
    </ModulePlaceholder>
  );
}
