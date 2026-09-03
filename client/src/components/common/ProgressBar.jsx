import React from 'react';

const colorMap = {
  brand: 'bg-gradient-to-r from-brand-600 to-indigo-400',
  emerald: 'bg-gradient-to-r from-emerald-600 to-teal-400',
  amber: 'bg-gradient-to-r from-amber-600 to-yellow-400',
  purple: 'bg-gradient-to-r from-purple-600 to-fuchsia-400',
  cyan: 'bg-gradient-to-r from-cyan-600 to-blue-400',
};

export default function ProgressBar({
  value = 0,
  max = 100,
  color = 'brand',
  height = 'h-2',
  showLabel = false,
  label,
  className = '',
}) {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  return (
    <div className={`w-full ${className}`}>
      {(showLabel || label) && (
        <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5 font-medium">
          <span>{label}</span>
          <span className="text-slate-200">{percentage}%</span>
        </div>
      )}
      <div className={`w-full bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-slate-700/40 ${height}`}>
        <div
          className={`${colorMap[color] || colorMap.brand} h-full rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
