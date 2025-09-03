import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { GameZone } from '@/types/game';
import { getRandomQuestionByCategory } from '@/data/questions';
import { useGameState } from '@/hooks/useGameState';
import { useSound } from '@/hooks/useSound';
import GameMap from './GameMap';
import QuestionModal from './QuestionModal';
import ProgressBar from './ProgressBar';
import GameOverScreen from './GameOverScreen';

const KnowledgeRaceGame: React.FC = () => {
  const { gameState, startGame, completeZone, updateBotProgress, resetGame, setCurrentZone } = useGameState();
  const { playCorrectSound, playWrongSound } = useSound();
  const [currentQuestion, setCurrentQuestion] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);

  // Bot progress simulation
  useEffect(() => {
    if (gameState.gameStarted && !gameState.gameCompleted) {
      const interval = setInterval(() => {
        updateBotProgress();
      }, 8000 + Math.random() * 4000); // Bot answers every 8-12 seconds

      return () => clearInterval(interval);
    }
  }, [gameState.gameStarted, gameState.gameCompleted, updateBotProgress]);

  const handleZoneClick = (zone: GameZone) => {
    const question = getRandomQuestionByCategory(zone);
    if (question) {
      setCurrentQuestion(question);
      setCurrentZone(zone);
      setShowModal(true);
    }
  };

  const handleAnswer = (correct: boolean) => {
    if (correct) {
      playCorrectSound();
    } else {
      playWrongSound();
    }

    if (gameState.currentZone) {
      completeZone(gameState.currentZone, correct);
    }

    setShowModal(false);
    setCurrentQuestion(null);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setCurrentQuestion(null);
    setCurrentZone(null);
  };

  const handlePlayAgain = () => {
    resetGame();
  };

  if (!gameState.gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-accent/10 flex items-center justify-center p-4">
        <div className="game-card p-8 max-w-lg w-full text-center">
          <div className="mb-6">
            <h1 className="text-4xl font-bold text-primary mb-4 animate-bounce-in">
              🏁 السباق المعرفي
            </h1>
            <div className="text-6xl mb-4 animate-fade-in">🧠🤖</div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              انطلق في رحلة معرفية مثيرة عبر 10 مجالات مختلفة! 
              تسابق مع الروبوت الذكي وأجب على الأسئلة لفتح المناطق المحجوبة.
            </p>
          </div>

          <div className="space-y-4 mb-8">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-muted p-3 rounded-lg">
                <div className="font-semibold text-primary">🎯 الهدف</div>
                <div>أكمل جميع المناطق قبل الروبوت</div>
              </div>
              <div className="bg-muted p-3 rounded-lg">
                <div className="font-semibold text-primary">🏆 الفوز</div>
                <div>احصل على أعلى نتيجة</div>
              </div>
            </div>
            
            <div className="text-sm text-muted-foreground">
              <strong>المجالات:</strong> العلوم • التاريخ • الرياضة • الفنون • الألغاز • معلومات عامة • جغرافيا • دين • لغة عربية • تكنولوجيا • اختبار الذكاء
            </div>
          </div>

          <Button 
            onClick={startGame}
            className="w-full game-button-primary text-xl py-4"
          >
            🚀 ابدأ السباق!
          </Button>
        </div>
      </div>
    );
  }

  if (gameState.gameCompleted) {
    return <GameOverScreen gameState={gameState} onPlayAgain={handlePlayAgain} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-accent/10 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="game-card p-4 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold text-primary">🏁 السباق المعرفي</h1>
            <div className="flex items-center gap-4">
              <div className="text-lg font-semibold">
                النقاط: <span className="text-primary">{gameState.score}</span>
              </div>
              <Button
                onClick={resetGame}
                variant="outline"
                size="sm"
                className="text-sm"
              >
                🔄 إعادة التشغيل
              </Button>
            </div>
          </div>

          {/* Progress Bars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ProgressBar
              label="تقدمك"
              progress={gameState.playerProgress}
              maxProgress={100}
              color="hsl(var(--primary))"
              icon="👤"
            />
            <ProgressBar
              label="تقدم الروبوت"
              progress={gameState.botProgress}
              maxProgress={100}
              color="hsl(var(--destructive))"
              icon="🤖"
            />
          </div>
        </div>

        {/* Game Map */}
        <div className="game-card p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-center">خريطة المناطق المعرفية</h2>
          <GameMap 
            completedZones={gameState.completedZones} 
            onZoneClick={handleZoneClick}
          />
        </div>

        {/* Instructions */}
        <div className="game-card p-4 text-center">
          <p className="text-muted-foreground">
            اضغط على المناطق المفتوحة للإجابة على الأسئلة وفتح المنطقة التالية!
          </p>
        </div>
      </div>

      {/* Question Modal */}
      {showModal && currentQuestion && (
        <QuestionModal
          question={currentQuestion}
          onAnswer={handleAnswer}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default KnowledgeRaceGame;