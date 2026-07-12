import React from 'react';

export default function Badge({ level = 'LOW' }) {
  const styles = {
    HIGH: 'bg-red-500/10 text-red-500 border border-red-500/20 shadow-[0_0_12px_rgba(239,68,68,0.15)]',
    MEDIUM: 'bg-amber-500/10 text-amber-500 border border-amber-500/20 shadow-[0_0_12px_rgba(245,158,11,0.15)]',
    LOW: 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shadow-[0_0_12px_rgba(16,185,129,0.15)]'
  };

  const labels = {
    HIGH: 'High Impact',
    MEDIUM: 'Med Impact',
    LOW: 'Low Impact'
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${styles[level] || styles.LOW}`}>
      {labels[level] || labels.LOW}
    </span>
  );
}
