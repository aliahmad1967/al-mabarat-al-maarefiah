import { ZoneInfo, GameZone } from '@/types/game';

export const gameZones: ZoneInfo[] = [
  {
    id: 'science',
    name: 'العلوم',
    icon: '🔬',
    color: 'hsl(var(--game-zone-science))',
    position: { x: 15, y: 20 },
    unlocked: true,
    completed: false
  },
  {
    id: 'history',
    name: 'التاريخ',
    icon: '🏺',
    color: 'hsl(var(--game-zone-history))',
    position: { x: 40, y: 15 },
    unlocked: false,
    completed: false
  },
  {
    id: 'sports',
    name: 'الرياضة',
    icon: '⚽',
    color: 'hsl(var(--game-zone-sports))',
    position: { x: 70, y: 25 },
    unlocked: false,
    completed: false
  },
  {
    id: 'arts',
    name: 'الفنون',
    icon: '🎨',
    color: 'hsl(var(--game-zone-arts))',
    position: { x: 25, y: 45 },
    unlocked: false,
    completed: false
  },
  {
    id: 'puzzles',
    name: 'الألغاز',
    icon: '🧩',
    color: 'hsl(var(--game-zone-puzzles))',
    position: { x: 60, y: 50 },
    unlocked: false,
    completed: false
  },
  {
    id: 'general',
    name: 'معلومات عامة',
    icon: '🌍',
    color: 'hsl(var(--game-zone-general))',
    position: { x: 80, y: 60 },
    unlocked: false,
    completed: false
  },
  {
    id: 'geography',
    name: 'جغرافيا',
    icon: '🗺️',
    color: 'hsl(var(--game-zone-geography))',
    position: { x: 30, y: 75 },
    unlocked: false,
    completed: false
  },
  {
    id: 'religion',
    name: 'دين',
    icon: '🕌',
    color: 'hsl(var(--game-zone-religion))',
    position: { x: 65, y: 80 },
    unlocked: false,
    completed: false
  },
  {
    id: 'language',
    name: 'لغة عربية',
    icon: '📚',
    color: 'hsl(var(--game-zone-language))',
    position: { x: 45, y: 65 },
    unlocked: false,
    completed: false
  },
  {
    id: 'technology',
    name: 'تكنولوجيا',
    icon: '💻',
    color: 'hsl(var(--game-zone-technology))',
    position: { x: 85, y: 35 },
    unlocked: false,
    completed: false
  },
  {
    id: 'iq',
    name: 'اختبار الذكاء',
    icon: '🧠',
    color: 'hsl(var(--game-zone-iq))',
    position: { x: 15, y: 85 },
    unlocked: false,
    completed: false
  }
];

export const getNextUnlockedZone = (completedZones: GameZone[]): ZoneInfo | null => {
  const zoneOrder: GameZone[] = ['science', 'history', 'sports', 'arts', 'puzzles', 'general', 'geography', 'religion', 'language', 'technology', 'iq'];
  
  for (const zoneId of zoneOrder) {
    if (!completedZones.includes(zoneId)) {
      return gameZones.find(zone => zone.id === zoneId) || null;
    }
  }
  
  return null;
};

export const getZoneInfo = (zoneId: GameZone): ZoneInfo | null => {
  return gameZones.find(zone => zone.id === zoneId) || null;
};