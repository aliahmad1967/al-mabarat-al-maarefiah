export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  category: GameZone;
}

export type GameZone = 
  | 'science' 
  | 'history' 
  | 'sports' 
  | 'arts' 
  | 'puzzles'
  | 'general'
  | 'geography'
  | 'religion' 
  | 'language'
  | 'technology'
  | 'iq';

export interface ZoneInfo {
  id: GameZone;
  name: string;
  icon: string;
  color: string;
  position: { x: number; y: number };
  unlocked: boolean;
  completed: boolean;
}

export interface GameState {
  playerProgress: number;
  botProgress: number;
  completedZones: GameZone[];
  currentZone: GameZone | null;
  score: number;
  gameStarted: boolean;
  gameCompleted: boolean;
  playerWon: boolean;
}

export interface PlayerStats {
  totalGamesPlayed: number;
  totalWins: number;
  bestScore: number;
  fastestTime: number;
}