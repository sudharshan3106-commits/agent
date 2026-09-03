import React, { useState } from 'react';
import { Sparkles, X, Database, CheckCircle2 } from 'lucide-react';
import Badge from './Badge';

export default function DemoBanner({ isConnected = false }) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-gradient-to-r from-brand-950/90 via-slate-900/90 to-purple-950/90 border border-brand-800/40 rounded-xl px-4 py-2.5 mb-6 text-xs text-slate-300 flex items-center justify-between shadow-lg shadow-brand-950/50 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <div className="p-1.5 rounded-lg bg-brand-500/20 text-brand-400 border border-brand-500/30">
          <Sparkles className="w-4 h-4 animate-pulse" />
        </div>
        <div>
          <span className="font-semibold text-slate-100 mr-2">Foundation Prototype Mode:</span>
          <span className="text-slate-300">
            UI populated with realistic student profile data. Backend health endpoint is live at <code className="text-brand-300 bg-brand-950 px-1 py-0.5 rounded border border-brand-800/50">/api/health</code>.
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Badge variant={isConnected ? 'success' : 'brand'} size="sm">
          {isConnected ? (
            <>
              <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Backend Connected
            </>
          ) : (
            <>
              <Database className="w-3 h-3 text-brand-400" /> Demo Dataset
            </>
          )}
        </Badge>
        <button
          onClick={() => setVisible(false)}
          className="p-1 text-slate-400 hover:text-slate-200 transition-colors rounded-md hover:bg-slate-800"
          title="Dismiss banner"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
