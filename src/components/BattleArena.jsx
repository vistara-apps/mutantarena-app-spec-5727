import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swords, Zap, Clock, Trophy } from 'lucide-react';
import { useGame } from '../context/GameContext';
import MutantCard from './MutantCard';

const BattleArena = () => {
  const { mutants, selectedMutant, setSelectedMutant, battle } = useGame();
  const [battleState, setBattleState] = useState('selection'); // selection, battling, result
  const [opponent, setOpponent] = useState(null);
  const [wagerAmount, setWagerAmount] = useState(0.1);
  const [battleResult, setBattleResult] = useState(null);

  const generateOpponent = () => {
    const opponentStats = {
      id: 'opponent',
      name: 'Wild Mutant',
      strength: Math.floor(Math.random() * 80) + 20,
      speed: Math.floor(Math.random() * 80) + 20,
      intelligence: Math.floor(Math.random() * 80) + 20,
      battleWins: Math.floor(Math.random() * 50),
      battleLosses: Math.floor(Math.random() * 30),
      generation: Math.floor(Math.random() * 5) + 1,
      isLegendary: Math.random() < 0.1,
      dnaSequence: Array.from({length: 8}, () => Math.floor(Math.random() * 4))
    };
    setOpponent(opponentStats);
  };

  const startBattle = () => {
    if (!selectedMutant || !opponent) return;
    
    setBattleState('battling');
    
    // Simulate battle with delay
    setTimeout(() => {
      const result = battle(selectedMutant, opponent, wagerAmount);
      setBattleResult(result);
      setBattleState('result');
    }, 3000);
  };

  const resetBattle = () => {
    setBattleState('selection');
    setOpponent(null);
    setBattleResult(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        className="text-center space-y-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-display text-text">Battle Arena</h2>
        <p className="text-text-muted">Challenge opponents and prove your mutant's worth</p>
      </motion.div>

      <AnimatePresence mode="wait">
        {/* Selection Phase */}
        {battleState === 'selection' && (
          <motion.div
            key="selection"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Mutant Selection */}
            <div className="bg-surface border border-border rounded-lg p-6">
              <h3 className="text-h2 text-text mb-4">Select Your Champion</h3>
              
              {selectedMutant ? (
                <div className="grid lg:grid-cols-2 gap-6">
                  <MutantCard mutant={selectedMutant} />
                  <div className="space-y-4">
                    <button
                      onClick={() => setSelectedMutant(null)}
                      className="w-full px-4 py-2 bg-surface border border-border rounded-lg text-text-muted hover:text-text transition-colors"
                    >
                      Choose Different Mutant
                    </button>
                    
                    {/* Wager Selection */}
                    <div className="space-y-3">
                      <label className="text-sm font-medium text-text">Wager Amount (SOL)</label>
                      <input
                        type="range"
                        min="0.05"
                        max="0.5"
                        step="0.05"
                        value={wagerAmount}
                        onChange={(e) => setWagerAmount(parseFloat(e.target.value))}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-text-muted">
                        <span>0.05</span>
                        <span className="text-accent font-bold">{wagerAmount} SOL</span>
                        <span>0.5</span>
                      </div>
                    </div>

                    <button
                      onClick={generateOpponent}
                      className="w-full px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/80 transition-colors flex items-center justify-center space-x-2"
                    >
                      <Swords className="w-5 h-5" />
                      <span>Find Opponent</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mutants.map((mutant) => (
                    <MutantCard
                      key={mutant.id}
                      mutant={mutant}
                      variant="compact"
                      onClick={() => setSelectedMutant(mutant)}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Opponent */}
            {opponent && (
              <motion.div
                className="bg-surface border border-border rounded-lg p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h3 className="text-h2 text-text mb-4">Opponent Found</h3>
                <div className="grid lg:grid-cols-2 gap-6">
                  <MutantCard mutant={opponent} />
                  <div className="flex flex-col justify-center space-y-4">
                    <div className="text-center">
                      <p className="text-text-muted mb-2">Potential Winnings</p>
                      <p className="text-2xl font-bold text-accent">
                        +{(wagerAmount * 0.9).toFixed(3)} SOL
                      </p>
                    </div>
                    
                    <button
                      onClick={startBattle}
                      className="px-6 py-3 bg-accent text-black rounded-lg font-bold hover:bg-accent/80 transition-colors flex items-center justify-center space-x-2"
                    >
                      <Zap className="w-5 h-5" />
                      <span>START BATTLE</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Battle Phase */}
        {battleState === 'battling' && (
          <motion.div
            key="battling"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center space-y-8"
          >
            <div className="bg-surface border border-border rounded-lg p-8">
              <motion.div
                className="flex items-center justify-center space-x-8"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mb-3 battle-attack">
                    <Zap className="w-12 h-12 text-white" />
                  </div>
                  <p className="font-bold text-text">{selectedMutant?.name}</p>
                </div>

                <div className="text-4xl text-accent">VS</div>

                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-danger to-orange-500 rounded-full flex items-center justify-center mb-3">
                    <Swords className="w-12 h-12 text-white" />
                  </div>
                  <p className="font-bold text-text">{opponent?.name}</p>
                </div>
              </motion.div>

              <motion.div
                className="mt-8 flex items-center justify-center space-x-2"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Clock className="w-5 h-5 text-accent" />
                <p className="text-text-muted">Battle in progress...</p>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Result Phase */}
        {battleState === 'result' && battleResult && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <div className="bg-surface border border-border rounded-lg p-8 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
              >
                {battleResult.winnerId === selectedMutant.id ? (
                  <div className="space-y-4">
                    <Trophy className="w-16 h-16 text-accent mx-auto" />
                    <h3 className="text-h1 text-accent">VICTORY!</h3>
                    <p className="text-text-muted">Your mutant emerged triumphant</p>
                    <div className="bg-accent/20 border border-accent/50 rounded-lg p-4 inline-block">
                      <p className="text-accent font-bold text-xl">
                        +{(wagerAmount * 0.9).toFixed(3)} SOL
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Swords className="w-16 h-16 text-danger mx-auto" />
                    <h3 className="text-h1 text-danger">DEFEAT</h3>
                    <p className="text-text-muted">Better luck next time</p>
                    <div className="bg-danger/20 border border-danger/50 rounded-lg p-4 inline-block">
                      <p className="text-danger font-bold text-xl">
                        -{wagerAmount.toFixed(3)} SOL
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>

              <div className="mt-8 space-y-4">
                <h4 className="text-h2 text-text mb-4">Battle Log</h4>
                <div className="space-y-2 text-left max-w-md mx-auto">
                  {battleResult.moves.map((move, index) => (
                    <div key={index} className="flex justify-between p-2 bg-bg rounded">
                      <span className="text-text-muted">
                        {move.attacker === selectedMutant.id ? selectedMutant.name : opponent.name}
                      </span>
                      <span className="text-danger font-medium">{move.damage} damage</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex gap-4 justify-center">
                <button
                  onClick={resetBattle}
                  className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/80 transition-colors"
                >
                  Battle Again
                </button>
                <button
                  onClick={() => window.location.reload()}
                  className="px-6 py-3 bg-surface border border-border text-text rounded-lg font-medium hover:bg-border/20 transition-colors"
                >
                  Share Replay
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BattleArena;