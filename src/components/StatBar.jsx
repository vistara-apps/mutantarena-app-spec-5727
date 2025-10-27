import React from 'react';
import { motion } from 'framer-motion';

const StatBar = ({ value, max = 100, color = 'accent', variant = 'default' }) => {
  const percentage = Math.min((value / max) * 100, 100);
  
  const colorClasses = {
    'accent': 'bg-accent',
    'primary': 'bg-primary',
    'danger': 'bg-danger',
    'faction-apex': 'bg-faction-apex',
    'faction-shadow': 'bg-faction-shadow',
    'faction-chaos': 'bg-faction-chaos',
    'yellow': 'bg-yellow-400'
  };

  if (variant === 'radial') {
    return (
      <div className="relative w-16 h-16">
        <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 64 64">
          <circle
            cx="32"
            cy="32"
            r="28"
            stroke="hsl(240, 10%, 20%)"
            strokeWidth="4"
            fill="none"
          />
          <motion.circle
            cx="32"
            cy="32"
            r="28"
            stroke={`hsl(var(--${color}))`}
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            initial={{ strokeDasharray: "0 176" }}
            animate={{ strokeDasharray: `${(percentage / 100) * 176} 176` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-text">{value}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-border rounded-full h-2 overflow-hidden">
      <motion.div
        className={`h-full rounded-full ${colorClasses[color]}`}
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
    </div>
  );
};

export default StatBar;