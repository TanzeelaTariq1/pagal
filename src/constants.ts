export const AGE_GROUPS = ['Essential', 'Professional', 'Enterprise', 'Extreme'] as const;

export const THEME = {
  colors: {
    background: {
      dark: '#0f172a',
      card: '#1e293b',
      accent: '#3b82f6',
    },
    accents: {
      blue: '#3b82f6',
      cyan: '#06b6d4',
      violet: '#8b5cf6',
      rose: '#f43f5e',
    },
    text: {
      primary: '#f8fafc',
      secondary: '#94a3b8',
    }
  },
  animations: {
    hover: { scale: 1.02, transition: { type: 'spring', stiffness: 400 } },
    tap: { scale: 0.98 },
  }
};

export const CATEGORIES = [
  { name: 'Processors', icon: 'cpu', color: '#3b82f6' },
  { name: 'Graphics Cards', icon: 'monitor', color: '#06b6d4' },
  { name: 'Motherboards', icon: 'circuit-board', color: '#8b5cf6' },
  { name: 'Storage', icon: 'hard-drive', color: '#10b981' },
  { name: 'Peripherals', icon: 'mouse-pointer', color: '#f43f5e' },
  { name: 'Networking', icon: 'network', color: '#f59e0b' },
];
