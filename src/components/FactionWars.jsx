import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Trophy, Crown, Swords, TrendingUp } from 'lucide-react';
import { useGame } from '../context/GameContext';
import FactionBadge from './FactionBadge';

const FactionWars = () => {
  const { user, factions, joinFaction } = useGame();
  const [selectedFaction, setSelectedFaction] = useState(user.factionId);

  const mockLeaderboard = [
    { rank: 1, name: 'ShadowKnight', faction: 'shadow', points: 2847, winRate: 89 },
    { rank: 2, name: 'ApexHunter', faction: 'apex', points: 2756, winRate: 85 },
    { rank: 3, name: 'ChaosReign', faction: 'chaos', points: 2689, winRate: 82 },
    { rank: 4, name: 'VoidWalker', faction: 'shadow', points: 2634, winRate: 78 },
    { rank: 5, name: 'TitanForce', faction: 'apex', points: 2578, winRate: 81 },
  ];

  const currentTournament = {
    name: 'Weekly Dominance',
    timeLeft: '2d 14h 32m',
    prizePool: '45.6 SOL',
    participants: 1247
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        className="text-center space-y-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-display text-text">Faction Wars</h2>
        <p className="text-text-muted">Unite with your faction and dominate the arena</p>
      </motion.div>

      {/* Current Tournament */}
      <motion.div
        className="bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-lg p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <Trophy className="w-6 h-6 text-accent" />
              <h3 className="text-h1 text-text">{currentTournament.name}</h3>
            </div>
            <p className="text-text-muted">
              {currentTournament.participants} warriors competing for glory
            </p>
          </div>
          
          <div className="text-right">
            <p className="text-sm text-text-muted">Prize Pool</p>
            <p className="text-2xl font-bold text-accent">{currentTournament.prizePool}</p>
            <p className="text-sm text-text-muted">Ends in {currentTournament.timeLeft}</p>
          </div>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Faction Selection */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-h2 text-text">Choose Your Faction</h3>
          
          <div className="space-y-4">
            {factions.map((faction, index) => {
              const isSelected = selectedFaction === faction.id;
              const isUserFaction = user.factionId === faction.id;
              
              return (
                <motion.div
                  key={faction.id}
                  className={`bg-surface border rounded-lg p-6 cursor-pointer transition-all ${
                    isSelected 
                      ? `border-${faction.color} shadow-card` 
                      : 'border-border hover:border-border/60'
                  }`}
                  onClick={() => setSelectedFaction(faction.id)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <FactionBadge faction={faction} variant="full" />
                    {isUserFaction && (
                      <Crown className="w-5 h-5 text-accent" />
                    )}
                  </div>
                  
                  <p className="text-text-muted mb-4">{faction.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-text-muted">Members</p>
                      <p className="text-text font-medium">{faction.members.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-text-muted">Season Points</p>
                      <p className="text-accent font-bold">{faction.seasonPoints.toLocaleString()}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {selectedFaction && selectedFaction !== user.factionId && (
            <motion.button
              onClick={() => joinFaction(selectedFaction)}
              className="w-full px-6 py-3 bg-primary text-white rounded-lg font-bold hover:bg-primary/80 transition-colors"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Join Faction
            </motion.button>
          )}
        </motion.div>

        {/* Leaderboard */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-h2 text-text">Tournament Leaderboard</h3>
          
          <div className="bg-surface border border-border rounded-lg">
            <div className="p-4 border-b border-border">
              <div className="grid grid-cols-4 gap-4 text-sm font-medium text-text-muted">
                <span>Rank</span>
                <span>Player</span>
                <span>Points</span>
                <span>Win Rate</span>
              </div>
            </div>
            
            <div className="divide-y divide-border">
              {mockLeaderboard.map((player, index) => {
                const faction = factions.find(f => f.id === player.faction);
                
                return (
                  <motion.div
                    key={player.rank}
                    className="p-4 hover:bg-bg/50 transition-colors"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <div className="grid grid-cols-4 gap-4 items-center">
                      <div className="flex items-center space-x-2">
                        {player.rank <= 3 && (
                          <Crown className={`w-4 h-4 ${
                            player.rank === 1 ? 'text-yellow-400' :
                            player.rank === 2 ? 'text-gray-400' : 'text-orange-400'
                          }`} />
                        )}
                        <span className="font-bold text-text">#{player.rank}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <span className="text-text font-medium">{player.name}</span>
                        {faction && <FactionBadge faction={faction} variant="mini" />}
                      </div>
                      
                      <span className="text-accent font-bold">{player.points.toLocaleString()}</span>
                      <span className="text-text">{player.winRate}%</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface border border-border rounded-lg p-4 text-center">
              <Swords className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-micro text-text-muted">BATTLES TODAY</p>
              <p className="text-xl font-bold text-text">2,847</p>
            </div>
            
            <div className="bg-surface border border-border rounded-lg p-4 text-center">
              <TrendingUp className="w-8 h-8 text-accent mx-auto mb-2" />
              <p className="text-micro text-text-muted">ACTIVE PLAYERS</p>
              <p className="text-xl font-bold text-text">1,492</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FactionWars;