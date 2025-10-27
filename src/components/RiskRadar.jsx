import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, AlertTriangle, DollarSign, Clock, Users } from 'lucide-react';
import { useGame } from '../context/GameContext';
import StatBar from './StatBar';

const RiskRadar = () => {
  const { poolMetrics } = useGame();

  const riskLevel = 
    poolMetrics.riskScore < 30 ? 'low' :
    poolMetrics.riskScore < 70 ? 'medium' : 'high';

  const riskColors = {
    low: { bg: 'bg-accent/20', border: 'border-accent/50', text: 'text-accent' },
    medium: { bg: 'bg-yellow-400/20', border: 'border-yellow-400/50', text: 'text-yellow-400' },
    high: { bg: 'bg-danger/20', border: 'border-danger/50', text: 'text-danger' }
  };

  const mockData = {
    totalDeposits: 1247.8,
    totalWithdrawals: 1013.1,
    netFlow: 234.7,
    withdrawalQueue: 23,
    estimatedWaitTime: '2.3 hours',
    successRate: 97.8,
    hourlyVolume: [45, 67, 23, 89, 56, 78, 34, 91, 23, 67, 45, 82],
    topWithdrawers: [
      { address: '7Kx...9mP', amount: 12.7, timeInQueue: '45m' },
      { address: '3Bv...2nQ', amount: 8.9, timeInQueue: '1.2h' },
      { address: '9Mz...5wR', amount: 15.3, timeInQueue: '2.1h' }
    ]
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        className="text-center space-y-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-display text-text">Risk Radar</h2>
        <p className="text-text-muted">Real-time pool health and exit strategies</p>
      </motion.div>

      {/* Risk Overview */}
      <motion.div
        className={`border rounded-lg p-6 ${riskColors[riskLevel].bg} ${riskColors[riskLevel].border}`}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <AlertTriangle className={`w-6 h-6 ${riskColors[riskLevel].text}`} />
              <h3 className="text-h1 text-text">Pool Risk Level: {riskLevel.toUpperCase()}</h3>
            </div>
            <p className="text-text-muted">
              {riskLevel === 'low' && 'Pool is healthy with stable withdrawal patterns'}
              {riskLevel === 'medium' && 'Moderate risk - monitor withdrawal trends'}
              {riskLevel === 'high' && 'High risk detected - consider exit strategy'}
            </p>
          </div>
          
          <div className="text-right">
            <p className="text-sm text-text-muted">Risk Score</p>
            <p className={`text-3xl font-bold ${riskColors[riskLevel].text}`}>
              {poolMetrics.riskScore}/100
            </p>
          </div>
        </div>

        <div className="mt-4">
          <StatBar 
            value={poolMetrics.riskScore} 
            max={100} 
            color={riskLevel === 'low' ? 'accent' : riskLevel === 'medium' ? 'yellow' : 'danger'}
          />
        </div>
      </motion.div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Pool TVL',
            value: `${poolMetrics.currentTVL} SOL`,
            icon: DollarSign,
            color: 'text-accent',
            trend: 'up'
          },
          {
            label: 'Net Flow',
            value: `+${mockData.netFlow} SOL`,
            icon: TrendingUp,
            color: 'text-accent',
            trend: 'up'
          },
          {
            label: 'Withdrawal Rate',
            value: `${poolMetrics.withdrawalRate} SOL/hr`,
            icon: TrendingDown,
            color: 'text-yellow-400',
            trend: 'down'
          },
          {
            label: 'Queue Length',
            value: `${mockData.withdrawalQueue} users`,
            icon: Users,
            color: 'text-text',
            trend: 'stable'
          }
        ].map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={metric.label}
              className="bg-surface border border-border rounded-lg p-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-5 h-5 ${metric.color}`} />
                <div className={`w-2 h-2 rounded-full ${
                  metric.trend === 'up' ? 'bg-accent' :
                  metric.trend === 'down' ? 'bg-danger' : 'bg-text-muted'
                }`} />
              </div>
              <p className="text-micro text-text-muted">{metric.label}</p>
              <p className="text-lg font-bold text-text">{metric.value}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Exit Calculator */}
        <motion.div
          className="bg-surface border border-border rounded-lg p-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-h2 text-text mb-6">Exit Probability Calculator</h3>
          
          <div className="space-y-4">
            <div className="bg-bg rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-text-muted">Current Position in Queue</span>
                <span className="font-bold text-text">#7</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-text-muted">Estimated Wait Time</span>
                <span className="font-bold text-accent">{mockData.estimatedWaitTime}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-muted">Success Probability</span>
                <span className="font-bold text-accent">{mockData.successRate}%</span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-text">Optimal Exit Windows</h4>
              {[
                { time: 'Next 1 hour', probability: 95, color: 'accent' },
                { time: 'Next 6 hours', probability: 87, color: 'yellow' },
                { time: 'Next 24 hours', probability: 73, color: 'danger' }
              ].map((window, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-text-muted">{window.time}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-border rounded-full h-2">
                      <div 
                        className={`h-full rounded-full bg-${window.color}`}
                        style={{ width: `${window.probability}%` }}
                      />
                    </div>
                    <span className={`text-${window.color} font-medium`}>
                      {window.probability}%
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full px-6 py-3 bg-danger text-white rounded-lg font-bold hover:bg-danger/80 transition-colors">
              WITHDRAW NOW
            </button>
          </div>
        </motion.div>

        {/* Live Activity */}
        <motion.div
          className="bg-surface border border-border rounded-lg p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-h2 text-text mb-6">Live Withdrawal Queue</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm font-medium text-text-muted border-b border-border pb-2">
              <span>Address</span>
              <span>Amount</span>
              <span>Wait Time</span>
            </div>

            <div className="space-y-3">
              {mockData.topWithdrawers.map((withdrawer, index) => (
                <motion.div
                  key={index}
                  className="flex items-center justify-between p-3 bg-bg rounded-lg"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <span className="text-text font-mono text-sm">{withdrawer.address}</span>
                  <span className="text-accent font-bold">{withdrawer.amount} SOL</span>
                  <span className="text-text-muted text-sm">{withdrawer.timeInQueue}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-accent/10 border border-accent/30 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="w-4 h-4 text-accent" />
                <span className="font-medium text-accent">Queue Status</span>
              </div>
              <p className="text-sm text-text-muted">
                Processing normally. Average wait time has decreased by 15% in the last hour.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Volume Chart */}
      <motion.div
        className="bg-surface border border-border rounded-lg p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h3 className="text-h2 text-text mb-6">24-Hour Volume Trend</h3>
        
        <div className="flex items-end space-x-2 h-32">
          {mockData.hourlyVolume.map((volume, index) => (
            <motion.div
              key={index}
              className="flex-1 bg-primary/30 rounded-t"
              initial={{ height: 0 }}
              animate={{ height: `${(volume / Math.max(...mockData.hourlyVolume)) * 100}%` }}
              transition={{ delay: 0.6 + index * 0.05, duration: 0.5 }}
            />
          ))}
        </div>
        
        <div className="flex justify-between text-xs text-text-muted mt-2">
          <span>12 hrs ago</span>
          <span>6 hrs ago</span>
          <span>Now</span>
        </div>
      </motion.div>
    </div>
  );
};

export default RiskRadar;