import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const typeMap = {
  success: {
    bg: 'bg-emerald-950/90 border-emerald-800 text-emerald-200',
    icon: CheckCircle2,
    iconColor: 'text-emerald-400',
  },
  error: {
    bg: 'bg-rose-950/90 border-rose-800 text-rose-200',
    icon: AlertCircle,
    iconColor: 'text-rose-400',
  },
  info: {
    bg: 'bg-brand-950/90 border-brand-800 text-brand-200',
    icon: Info,
    iconColor: 'text-brand-400',
  },
};

export default function Toast({ message, type = 'info', onClose, className = '' }) {
  if (!message) return null;

  const current = typeMap[type] || typeMap.info;
  const Icon = current.icon;

  return (
    <div
      className={`flex items-start justify-between gap-3 p-3.5 rounded-xl border backdrop-blur-md shadow-xl text-xs ${current.bg} ${className} animate-in fade-in slide-in-from-top-2`}
      role="alert"
    >
      <div className="flex items-start gap-2.5">
        <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${current.iconColor}`} />
        <span className="leading-relaxed font-medium">{message}</span>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="p-0.5 text-slate-400 hover:text-slate-100 rounded transition-colors"
          aria-label="Close notification"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
