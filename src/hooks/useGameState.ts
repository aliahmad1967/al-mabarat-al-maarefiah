import { useState, useEffect, useCallback } from 'react';
import { GameState, GameZone, PlayerStats } from '@/types/game';

const STORAGE_KEY = 'knowledge-race-game';
const STATS_KEY = 'knowledge-race-stats';

const initialGameState: GameState = {
  playerProgress: 0,
  botProgress: 0,
  completedZones: [],
  currentZone: null,
  score: 0,
  gameStarted: false,
  gameCompleted: false,
  playerWon: false,
};

const initialStats: PlayerStats = {
  totalGamesPlayed: 0,
  totalWins: 0,
  bestScore: 0,
  fastestTime: 0,
};

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [stats, setStats] = useState<PlayerStats>(initialStats);

  // Load game state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const savedStats = localStorage.getItem(STATS_KEY);
    
    if (saved) {
      try {
        setGameState(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading game state:', error);
      }
    }

    if (savedStats) {
      try {
        setStats(JSON.parse(savedStats));
      } catch (error) {
        console.error('Error loading stats:', error);
      }
    }
  }, []);

  // Save game state to localStorage
  const saveGameState = useCallback((newState: GameState) => {
    setGameState(newState);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
  }, []);

  // Save stats to localStorage
  const saveStats = useCallback((newStats: PlayerStats) => {
    setStats(newStats);
    localStorage.setItem(STATS_KEY, JSON.stringify(newStats));
  }, []);

  const startGame = useCallback(() => {
    const newState = {
      ...initialGameState,
      gameStarted: true,
    };
    saveGameState(newState);
  }, [saveGameState]);

  const completeZone = useCallback((zone: GameZone, correct: boolean) => {
    setGameState(prev => {
      const newState = {
        ...prev,
        completedZones: correct ? [...prev.completedZones, zone] : prev.completedZones,
        playerProgress: correct ? prev.playerProgress + 10 : prev.playerProgress,
        score: correct ? prev.score + 10 : prev.score,
        currentZone: null,
      };

      // Check if game is completed
      if (newState.completedZones.length === 10) {
        newState.gameCompleted = true;
        newState.playerWon = newState.playerProgress > newState.botProgress;
        
        // Update stats
        const newStats = {
          ...stats,
          totalGamesPlayed: stats.totalGamesPlayed + 1,
          totalWins: newState.playerWon ? stats.totalWins + 1 : stats.totalWins,
          bestScore: Math.max(stats.bestScore, newState.score),
        };
        saveStats(newStats);
      }

      saveGameState(newState);
      return newState;
    });
  }, [saveGameState, saveStats, stats]);

  const updateBotProgress = useCallback(() => {
    setGameState(prev => {
      // Bot answers randomly with 70% success rate
      const botSuccess = Math.random() < 0.7;
      const newState = {
        ...prev,
        botProgress: botSuccess ? prev.botProgress + 8 : prev.botProgress + 2,
      };

      saveGameState(newState);
      return newState;
    });
  }, [saveGameState]);

  const resetGame = useCallback(() => {
    saveGameState(initialGameState);
  }, [saveGameState]);

  const setCurrentZone = useCallback((zone: GameZone | null) => {
    setGameState(prev => {
      const newState = { ...prev, currentZone: zone };
      saveGameState(newState);
      return newState;
    });
  }, [saveGameState]);

  return {
    gameState,
    stats,
    startGame,
    completeZone,
    updateBotProgress,
    resetGame,
    setCurrentZone,
  };
};