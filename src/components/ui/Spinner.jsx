import React from 'react';

export default function Spinner({ size = 'medium' }) {
  const sizes = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12'
  };

  return (
    <div className="flex justify-center items-center">
      <div className={`animate-spin rounded-full border-2 border-slate-300 dark:border-slate-700 border-t-blue-500 ${sizes[size]}`}></div>
    </div>
  );
}
