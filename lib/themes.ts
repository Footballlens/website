// lib/themes.ts
export const THEMES = {
  dark: {
    id: 'dark', icon: '🌑', label: { en: 'Dark', ar: 'داكن' },
    bg: '#07070f', surface: '#0e0e1c', card: '#111122',
    border: 'rgba(255,255,255,0.06)', borderHover: 'rgba(255,255,255,0.15)',
    text: '#f0f0ff', muted: '#6b7280', faint: '#1e1e32',
    accent: '#00E5FF', accent2: '#FF3D71', accent3: '#FFD700',
    navBg: 'rgba(7,7,15,0.97)', navBorder: '#00E5FF',
    cardBg: '#0e0e1c',
    tickerBg: 'linear-gradient(90deg,#FF3D71,#ff6b35)',
    heroOverlay: 'linear-gradient(to top,rgba(0,0,0,0.95) 0%,rgba(0,0,0,0.4) 50%,transparent 80%)',
  },
  stadium: {
    id: 'stadium', icon: '🏟️', label: { en: 'Stadium', ar: 'ملعب' },
    bg: '#03080f', surface: '#071525', card: '#0a1c30',
    border: 'rgba(0,180,255,0.12)', borderHover: 'rgba(0,180,255,0.3)',
    text: '#d4eeff', muted: '#5a8aaa', faint: '#0e2040',
    accent: '#00b4ff', accent2: '#00e5a0', accent3: '#FFD700',
    navBg: 'rgba(3,8,15,0.97)', navBorder: '#00b4ff',
    cardBg: '#071525',
    tickerBg: 'linear-gradient(90deg,#004080,#00b4ff)',
    heroOverlay: 'linear-gradient(to top,rgba(0,8,20,0.95) 0%,rgba(0,8,20,0.3) 50%,transparent 80%)',
  },
  fire: {
    id: 'fire', icon: '🔥', label: { en: 'Fire', ar: 'نار' },
    bg: '#0a0500', surface: '#140800', card: '#180a00',
    border: 'rgba(255,100,0,0.1)', borderHover: 'rgba(255,100,0,0.3)',
    text: '#fff5ee', muted: '#9a6040', faint: '#2a1200',
    accent: '#FF6600', accent2: '#FF0000', accent3: '#FFD700',
    navBg: 'rgba(10,5,0,0.97)', navBorder: '#FF6600',
    cardBg: '#140800',
    tickerBg: 'linear-gradient(90deg,#FF0000,#FF6600)',
    heroOverlay: 'linear-gradient(to top,rgba(10,3,0,0.95) 0%,rgba(10,3,0,0.3) 50%,transparent 80%)',
  },
  light: {
    id: 'light', icon: '☀️', label: { en: 'Light', ar: 'فاتح' },
    bg: '#f5f7fa', surface: '#ffffff', card: '#ffffff',
    border: 'rgba(0,0,0,0.08)', borderHover: 'rgba(0,0,0,0.2)',
    text: '#0a0a1a', muted: '#6b7280', faint: '#e5e7eb',
    accent: '#0066cc', accent2: '#E8003D', accent3: '#FF8C00',
    navBg: 'rgba(255,255,255,0.97)', navBorder: '#0066cc',
    cardBg: '#ffffff',
    tickerBg: 'linear-gradient(90deg,#E8003D,#FF6B35)',
    heroOverlay: 'linear-gradient(to top,rgba(0,0,0,0.8) 0%,rgba(0,0,0,0.2) 50%,transparent 80%)',
  },
} as const

export type ThemeName = keyof typeof THEMES
export type Theme = typeof THEMES[ThemeName]

export const CAT_COLORS: Record<string, string> = {
  'BREAKING': '#FF3D71', 'عاجل': '#FF3D71',
  'ANALYSIS': '#a78bfa', 'تحليل': '#a78bfa',
  'TRANSFER': '#FFD700', 'انتقالات': '#FFD700',
  'INJURY': '#f97316',   'إصابة': '#f97316',
  'CULTURE': '#34d399',  'ثقافة': '#34d399',
  'HISTORY': '#93c5fd',  'تاريخ': '#93c5fd',
  'INTERVIEW': '#38bdf8','مقابلة': '#38bdf8',
  'MATCH': '#00E5FF',    'مباريات': '#00E5FF',
}

export function getCatColor(cat: string, fallback = '#00E5FF') {
  return CAT_COLORS[cat] ?? fallback
}
