import React, { useState } from 'react';
import { Question } from '@/types/game';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

interface QuestionModalProps {
  question: Question;
  onAnswer: (correct: boolean) => void;
  onClose: () => void;
}

const QuestionModal: React.FC<QuestionModalProps> = ({ question, onAnswer, onClose }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);

  const handleAnswerSelect = (index: number) => {
    if (answered) return;
    
    setSelectedAnswer(index);
    setAnswered(true);
    
    const isCorrect = index === question.correctAnswer;
    
    setTimeout(() => {
      onAnswer(isCorrect);
    }, 1500);
  };

  const getOptionClassName = (index: number) => {
    if (!answered) {
      return 'game-button bg-white text-foreground border-2 border-border hover:border-primary hover:bg-primary/10';
    }
    
    if (index === question.correctAnswer) {
      return 'game-button bg-success text-success-foreground border-2 border-success';
    }
    
    if (index === selectedAnswer && index !== question.correctAnswer) {
      return 'game-button bg-destructive text-destructive-foreground border-2 border-destructive';
    }
    
    return 'game-button bg-muted text-muted-foreground border-2 border-border opacity-60';
  };

  return (
    <>
      {/* Backdrop */}
      <div className="modal-backdrop" onClick={onClose} />
      
      {/* Modal */}
      <div className="modal-content">
        <div className="game-card bg-card p-6 max-w-md w-full mx-4">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-primary">سؤال معرفي</h2>
            <Button
              variant="outline"
              size="icon"
              onClick={onClose}
              className="rounded-full"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Question */}
          <div className="mb-6">
            <p className="text-lg font-semibold text-center leading-relaxed">
              {question.text}
            </p>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                className={`w-full text-right p-4 rounded-lg transition-all duration-300 ${getOptionClassName(index)}`}
                onClick={() => handleAnswerSelect(index)}
                disabled={answered}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{option}</span>
                  <span className="text-sm opacity-70">
                    {String.fromCharCode(65 + index)}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Result message */}
          {answered && (
            <div className="mt-6 text-center animate-fade-in">
              {selectedAnswer === question.correctAnswer ? (
                <div className="text-success font-bold text-lg">
                  🎉 إجابة صحيحة! أحسنت!
                </div>
              ) : (
                <div className="text-destructive font-bold text-lg">
                  ❌ إجابة خاطئة! الإجابة الصحيحة هي: {question.options[question.correctAnswer]}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default QuestionModal;