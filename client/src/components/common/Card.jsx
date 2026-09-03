import React from 'react';

export default function Card({
  children,
  className = '',
  title,
  subtitle,
  icon: Icon,
  action,
  headerClassName = '',
  bodyClassName = '',
  glow = false,
}) {
  return (
    <div
      className={`glass-card rounded-2xl p-5 relative overflow-hidden transition-all duration-200 ${
        glow ? 'border-brand-500/30 shadow-[0_0_25px_rgba(99,102,241,0.12)]' : 'border-slate-800/80 hover:border-slate-700/80'
      } ${className}`}
    >
      {(title || subtitle || Icon || action) && (
        <div className={`flex items-start justify-between gap-4 mb-4 ${headerClassName}`}>
          <div className="flex items-center gap-3">
            {Icon && (
              <div className="p-2.5 rounded-xl bg-brand-950/80 border border-brand-800/40 text-brand-400">
                <Icon className="w-5 h-5" />
              </div>
            )}
            <div>
              {title && <h3 className="font-semibold text-slate-100 text-base leading-tight">{title}</h3>}
              {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
            </div>
          </div>
          {action && <div className="flex-shrink-0">{action}</div>}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}
