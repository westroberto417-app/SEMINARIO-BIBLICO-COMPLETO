export interface LevelTheme {
  id: number;
  label: string;
  gradient: string;
  solid: string;
  bevel: string;
  softBg: string;
  softBorder: string;
  softText: string;
  activeShadow: string;
  inactiveBg: string;
  inactiveBorder: string;
  inactiveBevel: string;
  ring: string;
  barColor: string;
}

export const LEVEL_THEMES: Record<number, LevelTheme> = {
  1: {
    id: 1,
    label: 'Nivel 1',
    gradient: 'linear-gradient(180deg, #0ea5e9 0%, #0369a1 100%)',
    solid: '#0284c7',
    bevel: '#075985',
    softBg: '#f0f9ff',
    softBorder: '#bae6fd',
    softText: '#0369a1',
    activeShadow:
      'inset 0 1px 0 rgba(255,255,255,0.42), 0 14px 28px -10px rgba(3,105,161,0.48), 0 4px 8px -2px rgba(3,105,161,0.28)',
    inactiveBg: 'linear-gradient(180deg, #e0f2fe 0%, #bae6fd 100%)',
    inactiveBorder: '#7dd3fc',
    inactiveBevel: '#38bdf8',
    ring: 'focus-visible:outline-sky-600',
    barColor: '#0284c7',
  },
  2: {
    id: 2,
    label: 'Nivel 2',
    gradient: 'linear-gradient(180deg, #f59e0b 0%, #b45309 100%)',
    solid: '#d97706',
    bevel: '#92400e',
    softBg: '#fffbeb',
    softBorder: '#fde68a',
    softText: '#b45309',
    activeShadow:
      'inset 0 1px 0 rgba(255,255,255,0.45), 0 14px 28px -10px rgba(180,83,9,0.46), 0 4px 8px -2px rgba(180,83,9,0.26)',
    inactiveBg: 'linear-gradient(180deg, #fef3c7 0%, #fde68a 100%)',
    inactiveBorder: '#fcd34d',
    inactiveBevel: '#f59e0b',
    ring: 'focus-visible:outline-amber-600',
    barColor: '#d97706',
  },
  3: {
    id: 3,
    label: 'Nivel 3',
    gradient: 'linear-gradient(180deg, #10b981 0%, #047857 100%)',
    solid: '#059669',
    bevel: '#065f46',
    softBg: '#ecfdf5',
    softBorder: '#a7f3d0',
    softText: '#047857',
    activeShadow:
      'inset 0 1px 0 rgba(255,255,255,0.42), 0 14px 28px -10px rgba(4,120,87,0.46), 0 4px 8px -2px rgba(4,120,87,0.26)',
    inactiveBg: 'linear-gradient(180deg, #d1fae5 0%, #a7f3d0 100%)',
    inactiveBorder: '#6ee7b7',
    inactiveBevel: '#10b981',
    ring: 'focus-visible:outline-emerald-600',
    barColor: '#059669',
  },
  4: {
    id: 4,
    label: 'Nivel 4',
    gradient: 'linear-gradient(180deg, #8b5cf6 0%, #5b21b6 100%)',
    solid: '#6d28d9',
    bevel: '#4c1d95',
    softBg: '#f5f3ff',
    softBorder: '#ddd6fe',
    softText: '#5b21b6',
    activeShadow:
      'inset 0 1px 0 rgba(255,255,255,0.4), 0 14px 28px -10px rgba(91,33,182,0.46), 0 4px 8px -2px rgba(91,33,182,0.26)',
    inactiveBg: 'linear-gradient(180deg, #ede9fe 0%, #ddd6fe 100%)',
    inactiveBorder: '#c4b5fd',
    inactiveBevel: '#8b5cf6',
    ring: 'focus-visible:outline-violet-600',
    barColor: '#6d28d9',
  },
};

export function getLevelTheme(levelId: number): LevelTheme {
  return LEVEL_THEMES[levelId] || LEVEL_THEMES[1];
}
