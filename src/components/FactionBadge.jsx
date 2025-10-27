import React from 'react';
import { Users } from 'lucide-react';

const FactionBadge = ({ faction, variant = 'mini' }) => {
  if (!faction) return null;

  const colorClasses = {
    'faction-apex': {
      bg: 'bg-faction-apex/20',
      border: 'border-faction-apex/50',
      text: 'text-faction-apex'
    },
    'faction-shadow': {
      bg: 'bg-faction-shadow/20',
      border: 'border-faction-shadow/50',
      text: 'text-faction-shadow'
    },
    'faction-chaos': {
      bg: 'bg-faction-chaos/20',
      border: 'border-faction-chaos/50',
      text: 'text-faction-chaos'
    }
  };

  const colors = colorClasses[faction.color] || colorClasses['faction-apex'];

  if (variant === 'mini') {
    return (
      <div className={`inline-flex items-center px-2 py-1 rounded-full border ${colors.bg} ${colors.border}`}>
        <span className={`text-xs font-medium ${colors.text}`}>
          {faction.name.split(' ').map(word => word[0]).join('')}
        </span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center space-x-2 px-3 py-2 rounded-lg border ${colors.bg} ${colors.border}`}>
      <Users className={`w-4 h-4 ${colors.text}`} />
      <div>
        <p className={`font-medium ${colors.text}`}>{faction.name}</p>
        {variant === 'full' && (
          <p className="text-xs text-text-muted">{faction.members} members</p>
        )}
      </div>
    </div>
  );
};

export default FactionBadge;