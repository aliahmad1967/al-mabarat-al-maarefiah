import React from 'react';

interface ProgressBarProps {
  label: string;
  progress: number;
  maxProgress?: number;
  color?: string;
  icon?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ 
  label, 
  progress, 
  maxProgress = 100, 
  color = 'hsl(var(--primary))',
  icon 
}) => {
  const percentage = Math.min((progress / maxProgress) * 100, 100);

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          {icon && <span className="text-lg">{icon}</span>}
          <span className="font-semibold text-sm">{label}</span>
        </div>
        <span className="text-sm font-bold" style={{ color }}>
          {progress}/{maxProgress}
        </span>
      </div>
      
      <div className="progress-bar">
        <div 
          className="progress-fill transition-all duration-500 ease-out"
          style={{ 
            width: `${percentage}%`,
            background: `linear-gradient(90deg, ${color}, ${color}dd)`
          }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;