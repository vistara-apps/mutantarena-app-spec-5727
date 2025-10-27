import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Zap, Users, TrendingUp } from 'lucide-react';
import { useGame } from '../context/GameContext';
import MutantCard from './MutantCard';
import StatBar from './StatBar';
import FactionBadge from './FactionBadge';

const Dashboard = () => {
  const { user, mutants, selectedMutant, poolMetrics, factions, battleHistory } = useGame();
  
  const userFaction = factions.find(f => f.id === user.factionId);
  const recentBattles = battleHistory.slice(0, 3);

  const stats = [
    {
      label: 'Season Rank',
      value: `#${user.seasonRank}`,
      icon: Trophy,
      color: 'text-accent'
    },
    {
      label: 'Total Mutants',
      value: mutants.length,
      icon: Zap,
      color: 'text-primary'
    },
    {
      label: 'Battle Win Rate',
      value: `${selectedMutant ? Math.round((selectedMutant.battleWins / Math.max(1, selectedMutant.battleWins + selectedMutant.battleLosses)) * 100) : 0}%`,
      icon: TrendingUp,
      color: 'text-accent'
    },
    {
      label: 'Invite Codes',
      value: user.inviteCodesRemaining,
      icon: Users,
      color: 'text-primary'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        className="bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg p-6 border border-primary/30"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-h1 text-text mb-2">
              Welcome to the Arena, {user.username}
            </h2>
            <p className="text-text-muted">
              {userFaction ? `Representing ${userFaction.name}` : 'Choose your faction to begin'}
            </p>
          </div>
          {userFaction && <FactionBadge faction={userFaction} variant="full" />}
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              className="bg-surface border border-border rounded-lg p-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-5 h-5 ${stat.color}`} />
                <div>
                  <p className="text-micro text-text-muted">{stat.label}</p>
                  <p className="text-xl font-bold text-text">{stat.value}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Selected Mutant */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-h2 text-text">Champion Mutant</h3>
          {selectedMutant ? (
            <MutantCard mutant={selectedMutant} variant="default" />
          ) : (
            <div className="bg-surface border border-border rounded-lg p-6 text-center">
              <p className="text-text-muted">No mutant selected</p>
            </div>
          )}
        </motion.div>

        {/* Pool Health */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="text-h2 text-text">Pool Health</h3>
          <div className="bg-surface border border-border rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-text-muted">Total TVL</span>
              <span className="text-lg font-bold text-accent">{poolMetrics.currentTVL} SOL</span>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-text-muted">Risk Score</span>
                <span className={`font-bold ${
                  poolMetrics.riskScore < 30 ? 'text-accent' : 
                  poolMetrics.riskScore < 70 ? 'text-yellow-400' : 'text-danger'
                }`}>
                  {poolMetrics.riskScore}/100
                </span>
              </div>
              <StatBar 
                value={poolMetrics.riskScore} 
                max={100} 
                color={
                  poolMetrics.riskScore < 30 ? 'accent' : 
                  poolMetrics.riskScore < 70 ? 'yellow' : 'danger'
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-text-muted">Withdrawal Rate</span>
              <span className="text-text">{poolMetrics.withdrawalRate} SOL/hr</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recent Battles */}
      <motion.div
        className="space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <h3 className="text-h2 text-text">Recent Battles</h3>
        <div className="bg-surface border border-border rounded-lg">
          {recentBattles.length > 0 ? (
            <div className="divide-y divide-border">
              {recentBattles.map((battle, index) => {
                const mutant1 = mutants.find(m => m.id === battle.mutant1Id);
                const mutant2 = mutants.find(m => m.id === battle.mutant2Id);
                const isWin = battle.winnerId === battle.mutant1Id;
                
                return (
                  <div key={battle.id} className="p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-3 h-3 rounded-full ${isWin ? 'bg-accent' : 'bg-danger'}`} />
                      <div>
                        <p className="text-text font-medium">
                          {mutant1?.name || 'Unknown'} vs {mutant2?.name || 'Opponent'}
                        </p>
                        <p className="text-sm text-text-muted">
                          {new Date(battle.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${isWin ? 'text-accent' : 'text-danger'}`}>
                        {isWin ? `+${(battle.wagerAmount * 0.9).toFixed(3)}` : `-${battle.wagerAmount.toFixed(3)}`} SOL
                      </p>
                      <p className="text-sm text-text-muted">
                        {isWin ? 'Victory' : 'Defeat'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-6 text-center">
              <p className="text-text-muted">No battles yet. Enter the arena to start your legend!</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;