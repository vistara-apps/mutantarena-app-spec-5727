import React from 'react';
import { motion } from 'framer-motion';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap, Swords, Dna, Users, TrendingUp, Settings } from 'lucide-react';
import { useGame } from '../context/GameContext';

const Header = ({ activeTab, setActiveTab }) => {
  const { user, factions } = useGame();
  
  const userFaction = factions.find(f => f.id === user.factionId);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Zap },
    { id: 'battle', label: 'Battle Arena', icon: Swords },
    { id: 'evolution', label: 'Evolution Lab', icon: Dna },
    { id: 'factions', label: 'Faction Wars', icon: Users },
    { id: 'risk', label: 'Risk Radar', icon: TrendingUp },
  ];

  return (
    <header className="border-b border-border bg-surface/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-text">MutantArena</h1>
              <p className="text-xs text-text-muted">Breed. Battle. Dominate.</p>
            </div>
          </motion.div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <motion.button
                  key={item.id}
                  className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-all ${
                    isActive 
                      ? 'bg-primary text-white shadow-glow' 
                      : 'text-text-muted hover:text-text hover:bg-surface'
                  }`}
                  onClick={() => setActiveTab(item.id)}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </motion.button>
              );
            })}
          </nav>

          {/* User Info & Wallet */}
          <div className="flex items-center space-x-4">
            {/* Faction Badge */}
            {userFaction && (
              <motion.div 
                className={`px-3 py-1 rounded-full bg-${userFaction.color}/20 border border-${userFaction.color}/50`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <span className={`text-sm font-medium text-${userFaction.color}`}>
                  {userFaction.name}
                </span>
              </motion.div>
            )}

            {/* Winnings */}
            <div className="hidden sm:block text-right">
              <p className="text-sm text-text-muted">Total Winnings</p>
              <p className="text-lg font-bold text-accent">{user.totalWinnings.toFixed(3)} SOL</p>
            </div>

            {/* Wallet Connect */}
            <ConnectButton />
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-border">
          <div className="flex items-center justify-around py-2">
            {navItems.slice(0, 4).map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  className={`p-2 rounded-lg transition-colors ${
                    isActive ? 'text-primary' : 'text-text-muted'
                  }`}
                  onClick={() => setActiveTab(item.id)}
                >
                  <Icon className="w-5 h-5" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;