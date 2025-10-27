import React, { createContext, useContext, useState, useEffect } from 'react';

const GameContext = createContext();

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};

const FACTIONS = [
  {
    id: 'apex',
    name: 'Apex Predators',
    color: 'faction-apex',
    description: 'Strength dominates all',
    members: 1247,
    seasonPoints: 8543
  },
  {
    id: 'shadow',
    name: 'Shadow Syndicate',
    color: 'faction-shadow',
    description: 'Intelligence conquers',
    members: 1156,
    seasonPoints: 7892
  },
  {
    id: 'chaos',
    name: 'Chaos Collective',
    color: 'faction-chaos',
    description: 'Speed is survival',
    members: 1089,
    seasonPoints: 7234
  }
];

const generateMutant = (generation = 1, parent1 = null, parent2 = null) => {
  const traits = ['Alpha', 'Berserker', 'Phantom', 'Viper', 'Titan', 'Shadow', 'Nova', 'Chaos'];
  const names = ['Zyx', 'Krix', 'Vex', 'Nyx', 'Flux', 'Hex', 'Rex', 'Lux'];
  
  let strength, speed, intelligence;
  
  if (parent1 && parent2) {
    // Inherit traits from parents with mutation
    strength = Math.min(100, Math.max(1, Math.floor((parent1.strength + parent2.strength) / 2) + (Math.random() * 20 - 10)));
    speed = Math.min(100, Math.max(1, Math.floor((parent1.speed + parent2.speed) / 2) + (Math.random() * 20 - 10)));
    intelligence = Math.min(100, Math.max(1, Math.floor((parent1.intelligence + parent2.intelligence) / 2) + (Math.random() * 20 - 10)));
  } else {
    // Random starter stats
    strength = Math.floor(Math.random() * 60) + 20;
    speed = Math.floor(Math.random() * 60) + 20;
    intelligence = Math.floor(Math.random() * 60) + 20;
  }

  return {
    id: Math.random().toString(36).substr(2, 9),
    name: names[Math.floor(Math.random() * names.length)] + '-' + traits[Math.floor(Math.random() * traits.length)],
    strength,
    speed,
    intelligence,
    generation,
    battleWins: 0,
    battleLosses: 0,
    isLegendary: false,
    dnaSequence: Array.from({length: 8}, () => Math.floor(Math.random() * 4)),
    parent1: parent1?.id || null,
    parent2: parent2?.id || null,
    createdAt: new Date().toISOString()
  };
};

export const GameProvider = ({ children }) => {
  const [user, setUser] = useState({
    walletAddress: null,
    username: 'Anonymous',
    factionId: null,
    totalWinnings: 0,
    seasonRank: 156,
    inviteCodesRemaining: 3
  });

  const [mutants, setMutants] = useState([]);
  const [selectedMutant, setSelectedMutant] = useState(null);
  const [battleHistory, setBattleHistory] = useState([]);
  const [poolMetrics, setPoolMetrics] = useState({
    currentTVL: 234.7,
    withdrawalRate: 12.3,
    riskScore: 65,
    lastUpdated: new Date().toISOString()
  });

  const [isConnected, setIsConnected] = useState(false);

  // Initialize with starter mutant
  useEffect(() => {
    if (mutants.length === 0) {
      const starterMutant = generateMutant();
      setMutants([starterMutant]);
      setSelectedMutant(starterMutant);
    }
  }, [mutants.length]);

  const joinFaction = (factionId) => {
    setUser(prev => ({ ...prev, factionId }));
  };

  const breedMutants = (parent1, parent2) => {
    if (!parent1 || !parent2) return null;
    
    const offspring = generateMutant(
      Math.max(parent1.generation, parent2.generation) + 1,
      parent1,
      parent2
    );
    
    setMutants(prev => [...prev, offspring]);
    return offspring;
  };

  const battle = (mutant1, mutant2, wagerAmount = 0.1) => {
    // Simple battle logic based on trait matchups
    const calculateWinChance = (m1, m2) => {
      const strengthAdvantage = m1.strength > m2.speed ? 0.3 : 0;
      const speedAdvantage = m1.speed > m2.intelligence ? 0.3 : 0;
      const intelligenceAdvantage = m1.intelligence > m2.strength ? 0.3 : 0;
      
      const totalAdvantage = strengthAdvantage + speedAdvantage + intelligenceAdvantage;
      return 0.5 + (totalAdvantage * 0.2); // Base 50% + advantages
    };

    const winChance = calculateWinChance(mutant1, mutant2);
    const isWin = Math.random() < winChance;
    
    const battleResult = {
      id: Math.random().toString(36).substr(2, 9),
      mutant1Id: mutant1.id,
      mutant2Id: mutant2.id,
      winnerId: isWin ? mutant1.id : mutant2.id,
      wagerAmount,
      timestamp: new Date().toISOString(),
      moves: [
        { attacker: mutant1.id, damage: Math.floor(Math.random() * 30) + 10 },
        { attacker: mutant2.id, damage: Math.floor(Math.random() * 30) + 10 },
        { attacker: isWin ? mutant1.id : mutant2.id, damage: Math.floor(Math.random() * 40) + 20 }
      ]
    };

    // Update mutant stats
    setMutants(prev => prev.map(m => {
      if (m.id === mutant1.id) {
        return {
          ...m,
          battleWins: isWin ? m.battleWins + 1 : m.battleWins,
          battleLosses: !isWin ? m.battleLosses + 1 : m.battleLosses
        };
      }
      if (m.id === mutant2.id) {
        return {
          ...m,
          battleWins: !isWin ? m.battleWins + 1 : m.battleWins,
          battleLosses: isWin ? m.battleLosses + 1 : m.battleLosses
        };
      }
      return m;
    }));

    // Update user winnings
    if (isWin) {
      setUser(prev => ({
        ...prev,
        totalWinnings: prev.totalWinnings + (wagerAmount * 0.9)
      }));
    }

    setBattleHistory(prev => [battleResult, ...prev]);
    return battleResult;
  };

  const value = {
    user,
    setUser,
    mutants,
    selectedMutant,
    setSelectedMutant,
    battleHistory,
    poolMetrics,
    factions: FACTIONS,
    isConnected,
    setIsConnected,
    joinFaction,
    breedMutants,
    battle,
    generateMutant
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
};