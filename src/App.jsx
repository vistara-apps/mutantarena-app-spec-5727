import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import BattleArena from './components/BattleArena';
import EvolutionLab from './components/EvolutionLab';
import FactionWars from './components/FactionWars';
import RiskRadar from './components/RiskRadar';
import { GameProvider } from './context/GameContext';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'battle':
        return <BattleArena />;
      case 'evolution':
        return <EvolutionLab />;
      case 'factions':
        return <FactionWars />;
      case 'risk':
        return <RiskRadar />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <GameProvider>
      <div className="min-h-screen bg-bg">
        <div className="relative">
          {/* Animated background */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5" />
            <motion.div
              className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
              animate={{
                x: [0, 100, 0],
                y: [0, -50, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            <motion.div
              className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent/20 rounded-full blur-3xl"
              animate={{
                x: [0, -80, 0],
                y: [0, 60, 0],
                scale: [1, 0.8, 1],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          </div>

          {/* Main content */}
          <div className="relative z-10">
            <Header activeTab={activeTab} setActiveTab={setActiveTab} />
            
            <main className="container mx-auto px-4 md:px-6 py-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {renderContent()}
                </motion.div>
              </AnimatePresence>
            </main>
          </div>
        </div>
      </div>
    </GameProvider>
  );
}

export default App;