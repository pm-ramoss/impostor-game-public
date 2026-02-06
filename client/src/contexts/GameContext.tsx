import React, { createContext, useContext, useState, ReactNode } from 'react';

export type GameMode = 'movies' | 'animals' | 'words' | 'professions' | 'questions' | 'videogames' | null;

export interface Player {
  id: string;
  name: string;
  isImpostor?: boolean;
}

export interface GameState {
  players: Player[];
  impostorCount: number;
  gameMode: GameMode;
  currentPlayerIndex: number;
  gameStarted: boolean;
  impostorsRevealed: boolean;
  usedThemes: Set<string>;
  currentTheme: string;
  lastImpostors: string[];
}

interface GameContextType {
  gameState: GameState;
  addPlayer: (name: string) => void;
  removePlayer: (id: string) => void;
  setImpostorCount: (count: number) => void;
  setGameMode: (mode: GameMode) => void;
  startGame: () => void;
  nextPlayer: () => void;
  previousPlayer: () => void;
  revealImpostors: () => void;
  resetGame: (keepPlayers?: boolean) => void;
  setCurrentTheme: (theme: string) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [gameState, setGameState] = useState<GameState>({
    players: [],
    impostorCount: 0,
    gameMode: null,
    currentPlayerIndex: 0,
    gameStarted: false,
    impostorsRevealed: false,
    usedThemes: new Set(),
    currentTheme: '',
    lastImpostors: [],
  });

  const addPlayer = (name: string) => {
    const newPlayer: Player = {
      id: Math.random().toString(36).substr(2, 9),
      name,
    };
    setGameState(prev => ({
      ...prev,
      players: [...prev.players, newPlayer],
    }));
  };

  const removePlayer = (id: string) => {
    setGameState(prev => ({
      ...prev,
      players: prev.players.filter(p => p.id !== id),
    }));
  };

  const setImpostorCount = (count: number) => {
    setGameState(prev => ({
      ...prev,
      impostorCount: count,
    }));
  };

  const setGameMode = (mode: GameMode) => {
    setGameState(prev => ({
      ...prev,
      gameMode: mode,
    }));
  };

  const startGame = () => {
    const impostorIndices = new Set<number>();
    let attempts = 0;
    const maxAttempts = 100;

    while (impostorIndices.size < gameState.impostorCount && attempts < maxAttempts) {
      const candidateIndices = new Set<number>();
      while (candidateIndices.size < gameState.impostorCount) {
        candidateIndices.add(Math.floor(Math.random() * gameState.players.length));
      }

      const candidateIds = Array.from(candidateIndices).map(i => gameState.players[i].id);
      
      // Verificar se não é o mesmo impostor 2 vezes seguidas
      let isValid = true;
      if (gameState.lastImpostors.length >= gameState.impostorCount) {
        const lastSet = new Set(gameState.lastImpostors.slice(-gameState.impostorCount));
        const candidateSet = new Set(candidateIds);
        isValid = !(lastSet.size === candidateSet.size && 
                   Array.from(lastSet).every(id => candidateSet.has(id)));
      }

      if (isValid) {
        impostorIndices.clear();
        candidateIndices.forEach(i => impostorIndices.add(i));
        break;
      }
      attempts++;
    }

    const updatedPlayers = gameState.players.map((player, index) => ({
      ...player,
      isImpostor: impostorIndices.has(index),
    }));

    const newImpostorIds = updatedPlayers
      .filter(p => p.isImpostor)
      .map(p => p.id);

    setGameState(prev => ({
      ...prev,
      players: updatedPlayers,
      gameStarted: true,
      currentPlayerIndex: 0,
      usedThemes: new Set(),
      currentTheme: '',
      lastImpostors: [...prev.lastImpostors, ...newImpostorIds].slice(-gameState.impostorCount * 2),
    }));
  };

  const nextPlayer = () => {
    setGameState(prev => ({
      ...prev,
      currentPlayerIndex: (prev.currentPlayerIndex + 1) % prev.players.length,
    }));
  };

  const previousPlayer = () => {
    setGameState(prev => ({
      ...prev,
      currentPlayerIndex: prev.currentPlayerIndex === 0 ? prev.players.length - 1 : prev.currentPlayerIndex - 1,
    }));
  };

  const revealImpostors = () => {
    setGameState(prev => ({
      ...prev,
      impostorsRevealed: true,
    }));
  };

  const resetGame = (keepPlayers: boolean = false) => {
    setGameState(prev => ({
      ...prev,
      gameMode: null,
      currentPlayerIndex: 0,
      gameStarted: false,
      impostorsRevealed: false,
      usedThemes: keepPlayers ? prev.usedThemes : new Set(),
      currentTheme: '',
      ...(keepPlayers ? {} : {
        impostorCount: 0,
        players: prev.players.map(p => ({
          ...p,
          isImpostor: undefined,
        })),
      }),
      ...(keepPlayers && {
        players: prev.players.map(p => ({
          ...p,
          isImpostor: undefined,
        })),
      }),
    }));
  };

  const setCurrentTheme = (theme: string) => {
    setGameState(prev => {
      const newUsedThemes = new Set(prev.usedThemes);
      newUsedThemes.add(theme);
      return {
        ...prev,
        currentTheme: theme,
        usedThemes: newUsedThemes,
      };
    });
  };

  return (
    <GameContext.Provider
      value={{
        gameState,
        addPlayer,
        removePlayer,
        setImpostorCount,
        setGameMode,
        startGame,
        nextPlayer,
        previousPlayer,
        revealImpostors,
        resetGame,
        setCurrentTheme,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame deve ser usado dentro de GameProvider');
  }
  return context;
};
