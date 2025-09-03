import React from 'react';
import { Button } from '@/components/ui/button';
import { Share2 } from 'lucide-react';

interface ShareButtonProps {
  score: number;
  totalZones: number;
  playerWon: boolean;
}

const ShareButton: React.FC<ShareButtonProps> = ({ score, totalZones, playerWon }) => {
  const shareText = `🏆 لقد ${playerWon ? 'فزت' : 'لعبت'} في السباق المعرفي!
📊 النتيجة: ${score}/${totalZones * 10}
🎯 ${playerWon ? 'تمكنت من هزيمة الروبوت!' : 'محاولة رائعة!'}
🧠 اختبر معلوماتك في ${totalZones} مجالاً مختلفاً!

#السباق_المعرفي #تحدي_المعرفة`;

  const handleWhatsAppShare = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank');
  };

  const handleTwitterShare = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank');
  };

  const handleGeneralShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'السباق المعرفي',
          text: shareText,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback to clipboard
      try {
        await navigator.clipboard.writeText(shareText);
        alert('تم نسخ النص للحافظة!');
      } catch (error) {
        console.log('Error copying to clipboard:', error);
      }
    }
  };

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-bold text-center mb-4">شارك نتيجتك!</h3>
      
      <div className="grid grid-cols-1 gap-3">
        <Button
          onClick={handleWhatsAppShare}
          className="game-button-secondary flex items-center justify-center gap-2"
        >
          <span className="text-lg">📱</span>
          شارك على واتساب
        </Button>
        
        <Button
          onClick={handleTwitterShare}
          className="game-button bg-blue-500 text-white hover:bg-blue-600 flex items-center justify-center gap-2"
        >
          <span className="text-lg">🐦</span>
          شارك على تويتر
        </Button>
        
        <Button
          onClick={handleGeneralShare}
          className="game-button bg-gray-600 text-white hover:bg-gray-700 flex items-center justify-center gap-2"
        >
          <Share2 className="h-4 w-4" />
          مشاركة أخرى
        </Button>
      </div>
    </div>
  );
};

export default ShareButton;