import React from 'react';
import { GameZone } from '@/types/game';
import { gameZones } from '@/data/zones';

interface GameMapProps {
  completedZones: GameZone[];
  onZoneClick: (zone: GameZone) => void;
}

const GameMap: React.FC<GameMapProps> = ({ completedZones, onZoneClick }) => {
  const isZoneUnlocked = (zoneId: GameZone): boolean => {
    if (zoneId === 'science') return true; // First zone is always unlocked
    
    const zoneOrder: GameZone[] = ['science', 'history', 'sports', 'arts', 'puzzles', 'general', 'geography', 'religion', 'language', 'technology', 'iq'];
    const currentIndex = zoneOrder.indexOf(zoneId);
    
    if (currentIndex === 0) return true;
    return completedZones.includes(zoneOrder[currentIndex - 1]);
  };

  const isZoneCompleted = (zoneId: GameZone): boolean => {
    return completedZones.includes(zoneId);
  };

  return (
    <div className="relative w-full h-96 md:h-96 bg-gradient-to-b from-blue-200 via-green-200 to-yellow-200 rounded-xl overflow-hidden shadow-lg">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-4 left-8 w-6 h-6 bg-white rounded-full"></div>
        <div className="absolute top-12 right-12 w-4 h-4 bg-white rounded-full"></div>
        <div className="absolute bottom-8 left-16 w-8 h-8 bg-white rounded-full"></div>
        <div className="absolute bottom-16 right-8 w-5 h-5 bg-white rounded-full"></div>
      </div>

      {/* Path connections */}
      <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
        <defs>
          <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.6" />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        
        {/* Draw paths between zones */}
        {gameZones.slice(0, -1).map((zone, index) => {
          const nextZone = gameZones[index + 1];
          const x1 = `${zone.position.x}%`;
          const y1 = `${zone.position.y}%`;
          const x2 = `${nextZone.position.x}%`;
          const y2 = `${nextZone.position.y}%`;
          
          return (
            <line
              key={`path-${zone.id}-${nextZone.id}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="url(#pathGradient)"
              strokeWidth="3"
              strokeDasharray="5,5"
              className="animate-pulse"
            />
          );
        })}
      </svg>

      {/* Game zones */}
      {gameZones.map((zone) => {
        const unlocked = isZoneUnlocked(zone.id);
        const completed = isZoneCompleted(zone.id);
        
        return (
          <button
            key={zone.id}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 rounded-full border-2 md:border-4 border-white shadow-lg transition-all duration-300 z-10 ${
              completed
                ? 'bg-success shadow-glow animate-bounce-in'
                : unlocked
                ? 'bg-white hover:scale-110 cursor-pointer'
                : 'bg-gray-300 cursor-not-allowed opacity-60'
            }`}
            style={{
              left: `${zone.position.x}%`,
              top: `${zone.position.y}%`,
              backgroundColor: unlocked ? zone.color : undefined,
            }}
            onClick={() => unlocked && !completed && onZoneClick(zone.id)}
            disabled={!unlocked || completed}
            title={zone.name}
          >
            <div className="flex flex-col items-center justify-center h-full">
              <span className="text-lg md:text-2xl mb-0 md:mb-1">{zone.icon}</span>
              {completed && (
                <span className="absolute -bottom-1 -right-1 text-yellow-400 text-lg">
                  ✨
                </span>
              )}
            </div>
            
            {/* Zone name label */}
            <div className="absolute top-full mt-1 md:mt-2 left-1/2 transform -translate-x-1/2 bg-white px-1 md:px-2 py-0.5 md:py-1 rounded-md md:rounded-lg shadow-md text-xs md:text-xs font-semibold text-center whitespace-nowrap max-w-20 md:max-w-none overflow-hidden text-ellipsis">
              {zone.name}
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default GameMap;