import React from 'react';
import { Map, CheckCircle2, Circle, PlayCircle, BookOpen, Clock, Award } from 'lucide-react';
import ModulePlaceholder from '../components/common/ModulePlaceholder';
import LearningProgressCard from '../components/dashboard/LearningProgressCard';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import { DEMO_LEARNING_PROGRESS_DATA } from '../utils/demoData';

export default function Roadmap() {
  const data = DEMO_LEARNING_PROGRESS_DATA;

  return (
    <ModulePlaceholder
      moduleName="Personalized Learning Roadmap"
      icon={Map}
      description="Adaptive, milestone-driven curriculum generated to bridge your verified skill gaps before placement season."
      plannedFeatures={[
        "Gemini AI Dynamic Roadmap: Tailors topic depth to your existing knowledge level",
        "Interactive Code Checkpoints: Submitting GitHub projects auto-verifies milestone completion",
        "Paced Scheduling: Syncs with your academic calendar and upcoming exam periods",
        "Curated Free Resources: Direct links to top documentation, YouTube deep-dives, and practice repos"
      ]}
      apiEndpoints={[
        { method: 'GET', path: '/api/roadmap', status: 'Scaffolded' },
        { method: 'POST', path: '/api/roadmap/generate', status: 'Scaffolded' },
        { method: 'PUT', path: '/api/roadmap/milestones/:id', status: 'Scaffolded' }
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <LearningProgressCard />
        </div>

        <Card title="Active Sprint Goals" icon={Award}>
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-brand-950/40 border border-brand-800/40">
              <span className="text-[10px] uppercase font-bold text-brand-400 block mb-1">Sprint Milestone</span>
              <p className="text-slate-200 font-semibold">Build Docker Multi-Stage Image for React & Express</p>
              <span className="text-[11px] text-slate-400 mt-1 block">Due: Sunday (3 days remaining)</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Upcoming Module</span>
              <p className="text-slate-300">PostgreSQL Indexing & Query Execution Plans</p>
            </div>
          </div>
        </Card>
      </div>
    </ModulePlaceholder>
  );
}
