import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { GameState } from '@/types/game';
import ShareButton from './ShareButton';
import { useSound } from '@/hooks/useSound';

interface GameOverScreenProps {
  gameState: GameState;
  onPlayAgain: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ gameState, onPlayAgain }) => {
  const { playVictorySound } = useSound();

  useEffect(() => {
    if (gameState.playerWon) {
      playVictorySound();
    }
  }, [gameState.playerWon, playVictorySound]);

  const getResultMessage = () => {
    if (gameState.playerWon) {
      return {
        title: '🏆 مبروك! لقد فزت!',
        subtitle: 'تمكنت من هزيمة الروبوت في السباق المعرفي!',
        emoji: '🎉',
        bgColor: 'bg-gradient-to-br from-green-400 to-emerald-500'
      };
    } else {
      return {
        title: '🤖 فاز الروبوت هذه المرة!',
        subtitle: 'محاولة رائعة! حاول مرة أخرى لتحسين نتيجتك',
        emoji: '💪',
        bgColor: 'bg-gradient-to-br from-blue-400 to-indigo-500'
      };
    }
  };

  const result = getResultMessage();

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <div className={`game-card p-8 max-w-md w-full mx-4 text-white ${result.bgColor}`}>
          {/* Result Header */}
          <div className="text-center mb-6">
            <div className="text-6xl mb-4 animate-bounce-in">
              {result.emoji}
            </div>
            <h1 className="text-2xl font-bold mb-2">
              {result.title}
            </h1>
            <p className="text-lg opacity-90">
              {result.subtitle}
            </p>
          </div>

          {/* Score Summary */}
          <div className="bg-white/20 rounded-lg p-4 mb-6 backdrop-blur-sm">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold">{gameState.score}</div>
                <div className="text-sm opacity-80">نقاطك</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{gameState.completedZones.length}/10</div>
                <div className="text-sm opacity-80">المناطق المكتملة</div>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-white/20">
              <div className="flex justify-between text-sm">
                <span>تقدمك: {gameState.playerProgress}%</span>
                <span>تقدم الروبوت: {gameState.botProgress}%</span>
              </div>
            </div>
          </div>

          {/* Share Section */}
          <div className="mb-6">
            <ShareButton 
              score={gameState.score} 
              totalZones={10} 
              playerWon={gameState.playerWon} 
            />
          </div>

          {/* Play Again Button */}
          <Button
            onClick={onPlayAgain}
            className="w-full game-button-primary text-lg py-3"
          >
            🎮 العب مرة أخرى
          </Button>
        </div>
      </div>
    </div>
  );
};

export default GameOverScreen;