import React from 'react';
import { Sparkles, Award, TrendingUp, Layers, CheckCircle2 } from 'lucide-react';
import ModulePlaceholder from '../components/common/ModulePlaceholder';
import SkillTwinCard from '../components/dashboard/SkillTwinCard';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import { DEMO_SKILL_TWIN_DATA } from '../utils/demoData';

export default function SkillTwin() {
  const data = DEMO_SKILL_TWIN_DATA;

  return (
    <ModulePlaceholder
      moduleName="AI Skill Twin Model"
      icon={Sparkles}
      description="The core digital replica of your skills, achievements, technical problem-solving speed, and verified competency vectors."
      plannedFeatures={[
        "Dynamic multi-vector skill representation mapped in 128-dimensional embedding space",
        "Automated sync with verified GitHub commits and technical test scores",
        "Twin simulation: see how acquiring new certifications changes your score",
        "Exportable verifiable Skill Twin badge for LinkedIn and resumes"
      ]}
      apiEndpoints={[
        { method: 'GET', path: '/api/skills/twin', status: 'Scaffolded' },
        { method: 'PUT', path: '/api/skills', status: 'Scaffolded' },
        { method: 'GET', path: '/api/skills/job-readiness', status: 'Scaffolded' }
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SkillTwinCard />
        </div>

        <Card title="Skill Dimension Weights" icon={Layers}>
          <div className="space-y-3 text-xs">
            {data.breakdown.map((item, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-300 font-medium">{item.subject}</span>
                <Badge variant={item.score > 80 ? 'brand' : 'warning'} size="sm">
                  {item.score}%
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </ModulePlaceholder>
  );
}
