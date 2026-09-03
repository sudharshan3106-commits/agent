import React from 'react';
import { TrendingUp, Target, Award, CheckCircle2, AlertTriangle } from 'lucide-react';
import ModulePlaceholder from '../components/common/ModulePlaceholder';
import JobReadinessCard from '../components/dashboard/JobReadinessCard';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';

export default function JobReadiness() {
  return (
    <ModulePlaceholder
      moduleName="Job Readiness Prediction"
      icon={TrendingUp}
      description="Predictive readiness analytics calculating your likelihood of passing technical screenings and receiving job offers for target roles."
      plannedFeatures={[
        "Market Tier Breakdown: Readiness scoring across FAANG / Tier 1 Tech vs High-Growth Startups vs Enterprise",
        "Offer Probability Estimator: Machine learning model trained on historical placement datasets",
        "What-if Simulator: Calculate score changes if you complete specific certifications or projects",
        "Detailed rubric of missing resume keywords and algorithmic requirements"
      ]}
      apiEndpoints={[
        { method: 'GET', path: '/api/skills/job-readiness', status: 'Scaffolded' }
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <JobReadinessCard />
        </div>

        <Card title="Tier-Wise Readiness" icon={Award}>
          <div className="space-y-3 text-xs">
            {[
              { tier: 'Product & AI Startups', score: 85, badge: 'High Match', variant: 'success' },
              { tier: 'Tier-1 Tech Enterprises', score: 78, badge: 'Target Goal', variant: 'brand' },
              { tier: 'Fintech & Quant Firms', score: 68, badge: 'Developing', variant: 'warning' },
            ].map((t, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-slate-200 font-semibold block">{t.tier}</span>
                  <Badge variant={t.variant} size="sm" className="mt-1">{t.badge}</Badge>
                </div>
                <span className="text-lg font-bold text-white">{t.score}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </ModulePlaceholder>
  );
}
