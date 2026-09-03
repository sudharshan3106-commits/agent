import React from 'react';
import { Code2, CheckCircle2, Play, Terminal, Award, Clock } from 'lucide-react';
import ModulePlaceholder from '../components/common/ModulePlaceholder';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';

export default function Assessments() {
  return (
    <ModulePlaceholder
      moduleName="Technical Assessments"
      icon={Code2}
      description="Hands-on coding challenges, data structure assessments, and framework benchmarks to independently verify your technical capabilities."
      plannedFeatures={[
        "In-browser Monaco code execution environment with live test runner",
        "Automated Big-O Time & Space Complexity runtime analyzer",
        "Company-specific assessment sets (TCS Digital, Amazon, Cisco, Goldman Sachs)",
        "Verified Skill Twin verified badge certification on passing scores"
      ]}
      apiEndpoints={[
        { method: 'GET', path: '/api/assessments', status: 'Scaffolded' },
        { method: 'GET', path: '/api/assessments/:id', status: 'Scaffolded' },
        { method: 'POST', path: '/api/assessments/:id/submit', status: 'Scaffolded' }
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: 'React & Component Architecture',
            difficulty: 'Intermediate',
            duration: '45 mins',
            questions: '3 coding challenges',
            status: 'Ready to take',
            badge: 'Frontend'
          },
          {
            title: 'Node.js & REST API Security',
            difficulty: 'Intermediate',
            duration: '60 mins',
            questions: '4 coding challenges',
            status: 'Ready to take',
            badge: 'Backend'
          },
          {
            title: 'Data Structures: Dynamic Programming',
            difficulty: 'Advanced',
            duration: '75 mins',
            questions: '3 algorithm challenges',
            status: 'Ready to take',
            badge: 'DSA'
          }
        ].map((test, i) => (
          <Card key={i} title={test.title} icon={Code2}>
            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-2">
                <Badge variant="brand" size="sm">{test.badge}</Badge>
                <Badge variant={test.difficulty === 'Advanced' ? 'danger' : 'warning'} size="sm">
                  {test.difficulty}
                </Badge>
              </div>
              <div className="text-slate-400 space-y-1">
                <p className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  <span>Duration: {test.duration}</span>
                </p>
                <p>{test.questions}</p>
              </div>
              <button
                disabled
                className="w-full py-2 rounded-xl bg-slate-800 text-slate-400 border border-slate-700 text-xs font-semibold cursor-not-allowed flex items-center justify-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Launch Assessment (AI Engine Pending)</span>
              </button>
            </div>
          </Card>
        ))}
      </div>
    </ModulePlaceholder>
  );
}
