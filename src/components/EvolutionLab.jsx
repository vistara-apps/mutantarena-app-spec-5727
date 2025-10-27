import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dna, Plus, Shuffle, Clock } from 'lucide-react';
import { useGame } from '../context/GameContext';
import MutantCard from './MutantCard';

const EvolutionLab = () => {
  const { mutants, breedMutants } = useGame();
  const [selectedParents, setSelectedParents] = useState([null, null]);
  const [offspring, setOffspring] = useState(null);
  const [isBreeding, setIsBreeding] = useState(false);

  const selectParent = (mutant, parentIndex) => {
    const newParents = [...selectedParents];
    newParents[parentIndex] = mutant;
    setSelectedParents(newParents);
  };

  const calculateOffspringPreview = () => {
    if (!selectedParents[0] || !selectedParents[1]) return null;
    
    const parent1 = selectedParents[0];
    const parent2 = selectedParents[1];
    
    return {
      strength: Math.floor((parent1.strength + parent2.strength) / 2),
      speed: Math.floor((parent1.speed + parent2.speed) / 2),
      intelligence: Math.floor((parent1.intelligence + parent2.intelligence) / 2),
      generation: Math.max(parent1.generation, parent2.generation) + 1,
      compatibility: Math.random() * 100
    };
  };

  const startBreeding = async () => {
    if (!selectedParents[0] || !selectedParents[1]) return;
    
    setIsBreeding(true);
    
    // Simulate breeding process
    setTimeout(() => {
      const newOffspring = breedMutants(selectedParents[0], selectedParents[1]);
      setOffspring(newOffspring);
      setIsBreeding(false);
    }, 3000);
  };

  const resetLab = () => {
    setSelectedParents([null, null]);
    setOffspring(null);
  };

  const preview = calculateOffspringPreview();
  const canBreed = selectedParents[0] && selectedParents[1] && selectedParents[0].id !== selectedParents[1].id;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        className="text-center space-y-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-display text-text">Evolution Lab</h2>
        <p className="text-text-muted">Combine mutants to create powerful offspring</p>
      </motion.div>

      {/* Parent Selection */}
      <div className="grid lg:grid-cols-2 gap-6">
        {[0, 1].map((parentIndex) => (
          <motion.div
            key={parentIndex}
            className="bg-surface border border-border rounded-lg p-6"
            initial={{ opacity: 0, x: parentIndex === 0 ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: parentIndex * 0.1 }}
          >
            <h3 className="text-h2 text-text mb-4">
              Parent {parentIndex + 1}
            </h3>
            
            {selectedParents[parentIndex] ? (
              <div className="space-y-4">
                <MutantCard mutant={selectedParents[parentIndex]} />
                <button
                  onClick={() => selectParent(null, parentIndex)}
                  className="w-full px-4 py-2 bg-bg border border-border rounded-lg text-text-muted hover:text-text transition-colors"
                >
                  Change Selection
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <Plus className="w-12 h-12 text-text-muted mx-auto mb-3" />
                  <p className="text-text-muted">Select a mutant to breed</p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-64 overflow-y-auto">
                  {mutants
                    .filter(m => m.id !== selectedParents[1 - parentIndex]?.id)
                    .map((mutant) => (
                      <div
                        key={mutant.id}
                        onClick={() => selectParent(mutant, parentIndex)}
                        className="cursor-pointer"
                      >
                        <MutantCard mutant={mutant} variant="compact" />
                      </div>
                    ))}
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Breeding Interface */}
      <AnimatePresence>
        {canBreed && (
          <motion.div
            className="bg-surface border border-border rounded-lg p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <h3 className="text-h2 text-text mb-6 text-center">Breeding Analysis</h3>
            
            <div className="grid lg:grid-cols-2 gap-6">
              {/* DNA Compatibility */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-text">DNA Compatibility</h4>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-text-muted">Compatibility Score</span>
                    <span className={`font-bold ${
                      preview.compatibility > 70 ? 'text-accent' : 
                      preview.compatibility > 40 ? 'text-yellow-400' : 'text-danger'
                    }`}>
                      {preview.compatibility.toFixed(1)}%
                    </span>
                  </div>
                  
                  <div className="bg-border rounded-full h-2">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${
                        preview.compatibility > 70 ? 'bg-accent' : 
                        preview.compatibility > 40 ? 'bg-yellow-400' : 'bg-danger'
                      }`}
                      style={{ width: `${preview.compatibility}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-text-muted">Generation</p>
                    <p className="text-text font-medium">Gen {preview.generation}</p>
                  </div>
                  <div>
                    <p className="text-text-muted">Breeding Cost</p>
                    <p className="text-accent font-bold">0.05 SOL</p>
                  </div>
                </div>
              </div>

              {/* Predicted Stats */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-text">Predicted Offspring</h4>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Strength</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-border rounded-full h-2">
                        <div 
                          className="h-full bg-faction-apex rounded-full"
                          style={{ width: `${preview.strength}%` }}
                        />
                      </div>
                      <span className="text-text font-medium w-8">{preview.strength}</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Speed</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-border rounded-full h-2">
                        <div 
                          className="h-full bg-faction-chaos rounded-full"
                          style={{ width: `${preview.speed}%` }}
                        />
                      </div>
                      <span className="text-text font-medium w-8">{preview.speed}</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-text-muted">Intelligence</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-border rounded-full h-2">
                        <div 
                          className="h-full bg-faction-shadow rounded-full"
                          style={{ width: `${preview.intelligence}%` }}
                        />
                      </div>
                      <span className="text-text font-medium w-8">{preview.intelligence}</span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-text-muted">
                  *Actual stats may vary due to genetic mutations
                </p>
              </div>
            </div>

            {/* Breed Button */}
            <div className="mt-6 text-center">
              {!isBreeding ? (
                <button
                  onClick={startBreeding}
                  className="px-8 py-3 bg-accent text-black rounded-lg font-bold hover:bg-accent/80 transition-colors flex items-center space-x-2 mx-auto"
                >
                  <Dna className="w-5 h-5" />
                  <span>BREED MUTANTS</span>
                </button>
              ) : (
                <div className="flex items-center justify-center space-x-3">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Shuffle className="w-6 h-6 text-accent" />
                  </motion.div>
                  <span className="text-text">Genetic fusion in progress...</span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Offspring Result */}
      <AnimatePresence>
        {offspring && (
          <motion.div
            className="bg-surface border border-accent/50 rounded-lg p-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="text-center mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
              >
                <Dna className="w-16 h-16 text-accent mx-auto mb-3" />
                <h3 className="text-h1 text-accent">Breeding Successful!</h3>
                <p className="text-text-muted">A new mutant has been born</p>
              </motion.div>
            </div>

            <div className="max-w-md mx-auto">
              <MutantCard mutant={offspring} />
            </div>

            <div className="mt-6 flex gap-4 justify-center">
              <button
                onClick={resetLab}
                className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/80 transition-colors"
              >
                Breed Again
              </button>
              <button
                onClick={() => {/* TODO: Navigate to mutant gallery */}}
                className="px-6 py-3 bg-surface border border-border text-text rounded-lg font-medium hover:bg-border/20 transition-colors"
              >
                View Collection
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EvolutionLab;