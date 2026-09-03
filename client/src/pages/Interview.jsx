import React from 'react';
import { Video, Mic, Sparkles, MessageSquare, Play, Award, CheckCircle2 } from 'lucide-react';
import ModulePlaceholder from '../components/common/ModulePlaceholder';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';

export default function Interview() {
  return (
    <ModulePlaceholder
      moduleName="AI Interview Preparation"
      icon={Video}
      description="Interactive real-time mock interviews simulating Behavioral, System Design, and Technical coding rounds with personalized feedback."
      plannedFeatures={[
        "Voice & text AI interviewer powered by Google Gemini",
        "STAR framework feedback on situational questions",
        "Filler-word, confidence, and speech-pace audio analysis",
        "Company-specific interview question sets & live coding sandbox"
      ]}
      apiEndpoints={[
        { method: 'GET', path: '/api/interview/sessions', status: 'Scaffolded' },
        { method: 'POST', path: '/api/interview/start', status: 'Scaffolded' },
        { method: 'POST', path: '/api/interview/submit-answer', status: 'Scaffolded' }
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: 'Full-Stack Behavioral & HR Round',
            duration: '20 mins',
            questions: '5 Behavioral & Leadership Questions',
            difficulty: 'Standard',
            badge: 'Behavioral'
          },
          {
            title: 'React & Frontend Deep Dive',
            duration: '35 mins',
            questions: '6 Architecture & Live Coding Prompts',
            difficulty: 'Intermediate',
            badge: 'Technical'
          },
          {
            title: 'System Design: Scalable URL Shortener',
            duration: '45 mins',
            questions: 'Architecture, DB Schema, Caching Strategy',
            difficulty: 'Advanced',
            badge: 'System Design'
          }
        ].map((interview, i) => (
          <Card key={i} title={interview.title} icon={Video}>
            <div className="space-y-3 text-xs">
              <Badge variant="brand" size="sm">{interview.badge}</Badge>
              <p className="text-slate-400">{interview.questions}</p>
              <p className="text-slate-500">Estimated Duration: {interview.duration}</p>
              <button
                disabled
                className="w-full py-2 rounded-xl bg-slate-800 text-slate-400 border border-slate-700 text-xs font-semibold cursor-not-allowed flex items-center justify-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Start Mock Session (AI Engine Pending)</span>
              </button>
            </div>
          </Card>
        ))}
      </div>
    </ModulePlaceholder>
  );
}
