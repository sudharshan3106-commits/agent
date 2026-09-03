import React from 'react';

const variants = {
  default: 'bg-slate-800 text-slate-300 border-slate-700',
  brand: 'bg-brand-950/80 text-brand-300 border-brand-800/60 shadow-[0_0_10px_rgba(99,102,241,0.15)]',
  success: 'bg-emerald-950/80 text-emerald-300 border-emerald-800/60',
  warning: 'bg-amber-950/80 text-amber-300 border-amber-800/60',
  danger: 'bg-rose-950/80 text-rose-300 border-rose-800/60',
  cyan: 'bg-cyan-950/80 text-cyan-300 border-cyan-800/60',
  purple: 'bg-purple-950/80 text-purple-300 border-purple-800/60',
};

const sizes = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-xs px-2.5 py-1 font-medium',
  lg: 'text-sm px-3 py-1 font-medium',
};

export default function Badge({ children, variant = 'default', size = 'md', className = '', icon: Icon }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${variants[variant] || variants.default} ${sizes[size] || sizes.md} ${className}`}
    >
      {Icon && <Icon className="w-3.5 h-3.5" />}
      {children}
    </span>
  );
}
