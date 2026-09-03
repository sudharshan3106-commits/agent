import React from 'react';
import { Settings as SettingsIcon, Bell, Key, Database, Shield, Moon } from 'lucide-react';
import ModulePlaceholder from '../components/common/ModulePlaceholder';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';

export default function Settings() {
  return (
    <ModulePlaceholder
      moduleName="Platform & Account Settings"
      icon={SettingsIcon}
      description="Manage account authentication credentials, notification triggers, Supabase connection preferences, and privacy controls."
      plannedFeatures={[
        "Supabase OAuth Provider linking (Google, GitHub)",
        "Email and browser push notification controls for job alerts",
        "Public vs Private Skill Twin portfolio sharing link generation",
        "Data export & full GDPR/Privacy compliance deletion"
      ]}
      apiEndpoints={[
        { method: 'GET', path: '/api/auth/session', status: 'Scaffolded' },
        { method: 'POST', path: '/api/auth/logout', status: 'Scaffolded' }
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="System Environment & Status" icon={Database}>
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-300 font-medium">Backend API Host</span>
              <code className="text-brand-300 font-mono">http://localhost:5000</code>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-300 font-medium">Database Layer</span>
              <Badge variant="warning" size="sm">Supabase Pending</Badge>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-300 font-medium">AI Intelligence Engine</span>
              <Badge variant="brand" size="sm">Gemini AI (Next Phase)</Badge>
            </div>
          </div>
        </Card>

        <Card title="Security & Preferences" icon={Shield}>
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-slate-200 font-semibold">Demo Sandbox Mode</p>
                <p className="text-[11px] text-slate-400">Allows non-authenticated exploration of all routes</p>
              </div>
              <Badge variant="success" size="sm">Enabled</Badge>
            </div>
          </div>
        </Card>
      </div>
    </ModulePlaceholder>
  );
}
