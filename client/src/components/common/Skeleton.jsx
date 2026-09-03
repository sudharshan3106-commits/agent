import React from 'react';

export default function Skeleton({ className = '', height = 'h-4', width = 'w-full', rounded = 'rounded-xl' }) {
  return (
    <div
      className={`bg-slate-800/60 animate-pulse border border-slate-700/20 ${height} ${width} ${rounded} ${className}`}
    />
  );
}
