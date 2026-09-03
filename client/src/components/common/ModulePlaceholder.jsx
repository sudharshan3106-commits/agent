import React from 'react';
import { Sparkles, ArrowRight, CheckCircle2, Clock, Code2, Database } from 'lucide-react';
import Badge from './Badge';
import Card from './Card';
import Button from './Button';
import { Link } from 'react-router-dom';

export default function ModulePlaceholder({
  moduleName,
  icon: Icon,
  description,
  plannedFeatures = [],
  apiEndpoints = [],
  children,
}) {
  return (
    <div className="space-y-6">
      {/* Module Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-brand-950/40 to-slate-900 border border-slate-800 relative overflow-hidden shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-brand-950 border border-brand-800/60 text-brand-400">
              <Icon className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl font-bold text-white font-display">{moduleName}</h2>
                <Badge variant="brand" size="sm">Phase 1 Foundation</Badge>
              </div>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                {description}
              </p>
            </div>
          </div>

          <Link
            to="/dashboard"
            className="self-start sm:self-auto text-xs font-semibold px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Back to Dashboard</span>
          </Link>
        </div>
      </div>

      {/* Embedded Demo / Active Visuals if provided */}
      {children}

      {/* Architecture & Next Phase Blueprint */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card
          title="Planned Implementation Capabilities"
          subtitle="Features scheduled for full AI / Supabase activation"
          icon={Sparkles}
        >
          <ul className="space-y-2.5 text-xs text-slate-300">
            {plannedFeatures.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card
          title="Associated Backend REST Endpoints"
          subtitle="Routes scaffolded in Express server"
          icon={Code2}
        >
          <div className="space-y-2">
            {apiEndpoints.map((ep, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-mono"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${
                      ep.method === 'GET'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/40'
                        : ep.method === 'POST'
                        ? 'bg-brand-950 text-brand-400 border border-brand-800/40'
                        : 'bg-amber-950 text-amber-400 border border-amber-800/40'
                    }`}
                  >
                    {ep.method}
                  </span>
                  <span className="text-slate-300">{ep.path}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-sans">{ep.status || 'Scaffolded'}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
