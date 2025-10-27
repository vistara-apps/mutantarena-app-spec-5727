import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Zap, Gauge, Brain } from 'lucide-react';
import StatBar from './StatBar';

const MutantCard = ({ mutant, variant = 'default', onClick, isSelected = false }) => {
  if (!mutant) return null;

  const totalBattles = mutant.battleWins + mutant.battleLosses;
  const winRate = totalBattles > 0 ? Math.round((mutant.battleWins / totalBattles) * 100) : 0;

  const cardVariants = {
    default: 'p-6',
    compact: 'p-4',
    legendary: 'p-6 legendary-glow'
  };

  const actualVariant = mutant.isLegendary ? 'legendary' : variant;

  return (
    <motion.div
      className={`bg-surface border border-border rounded-lg cursor-pointer transition-all hover:border-primary/50 ${
        cardVariants[actualVariant]
      } ${isSelected ? 'ring-2 ring-primary' : ''}`}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      layout
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-text flex items-center gap-2">
            {mutant.name}
            {mutant.isLegendary && <Trophy className="w-4 h-4 text-accent" />}
          </h3>
          <p className="text-sm text-text-muted">Generation {mutant.generation}</p>
        </div>
        
        {variant !== 'compact' && (
          <div className="text-right">
            <p className="text-sm text-text-muted">Win Rate</p>
            <p className="text-lg font-bold text-accent">{winRate}%</p>
          </div>
        )}
      </div>

      {/* DNA Sequence */}
      {variant !== 'compact' && (
        <div className="mb-4">
          <p className="text-micro text-text-muted mb-2">DNA SEQUENCE</p>
          <div className="flex space-x-1">
            {mutant.dnaSequence.map((gene, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-sm ${
                  gene === 0 ? 'bg-faction-apex' :
                  gene === 1 ? 'bg-faction-shadow' :
                  gene === 2 ? 'bg-faction-chaos' : 'bg-accent'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Zap className="w-4 h-4 text-faction-apex" />
            <span className="text-sm text-text-muted">Strength</span>
          </div>
          <div className="flex-1 ml-4">
            <StatBar value={mutant.strength} max={100} color="faction-apex" />
          </div>
          <span className="text-sm font-medium text-text ml-2 w-8 text-right">
            {mutant.strength}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Gauge className="w-4 h-4 text-faction-chaos" />
            <span className="text-sm text-text-muted">Speed</span>
          </div>
          <div className="flex-1 ml-4">
            <StatBar value={mutant.speed} max={100} color="faction-chaos" />
          </div>
          <span className="text-sm font-medium text-text ml-2 w-8 text-right">
            {mutant.speed}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Brain className="w-4 h-4 text-faction-shadow" />
            <span className="text-sm text-text-muted">Intelligence</span>
          </div>
          <div className="flex-1 ml-4">
            <StatBar value={mutant.intelligence} max={100} color="faction-shadow" />
          </div>
          <span className="text-sm font-medium text-text ml-2 w-8 text-right">
            {mutant.intelligence}
          </span>
        </div>
      </div>

      {/* Battle Record */}
      {variant !== 'compact' && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-muted">Battle Record</span>
            <span className="text-text">
              {mutant.battleWins}W - {mutant.battleLosses}L
            </span>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default MutantCard;