// ============================================================
// Design system color tokens
// Dark-first color palette with premium feel
// ============================================================

export const colors = {
  // Primary brand colors - electric blue/indigo gradient
  primary: {
    50: '#eef2ff',
    100: '#e0e7ff',
    200: '#c7d2fe',
    300: '#a5b4fc',
    400: '#818cf8',
    500: '#6366f1', // Main primary
    600: '#4f46e5',
    700: '#4338ca',
    800: '#3730a3',
    900: '#312e81',
    950: '#1e1b4b',
  },

  // Accent - emerald green for success/match states
  accent: {
    50: '#ecfdf5',
    100: '#d1fae5',
    200: '#a7f3d0',
    300: '#6ee7b7',
    400: '#34d399',
    500: '#10b981',
    600: '#059669',
    700: '#047857',
    800: '#065f46',
    900: '#064e3b',
  },

  // Warning - amber for gaps/concerns
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
  },

  // Danger - rose for errors/rejections
  danger: {
    50: '#fff1f2',
    100: '#ffe4e6',
    200: '#fecdd3',
    300: '#fda4af',
    400: '#fb7185',
    500: '#f43f5e',
    600: '#e11d48',
    700: '#be123c',
  },

  // Neutral - zinc palette for text and backgrounds
  neutral: {
    50: '#fafafa',
    100: '#f4f4f5',
    200: '#e4e4e7',
    300: '#d4d4d8',
    400: '#a1a1aa',
    500: '#71717a',
    600: '#52525b',
    700: '#3f3f46',
    800: '#27272a',
    850: '#1f1f23',
    900: '#18181b',
    950: '#09090b',
  },

  // Semantic
  white: '#ffffff',
  black: '#000000',
  transparent: 'transparent',

  // Glass effect colors
  glass: {
    light: 'rgba(255, 255, 255, 0.08)',
    medium: 'rgba(255, 255, 255, 0.12)',
    heavy: 'rgba(255, 255, 255, 0.18)',
    border: 'rgba(255, 255, 255, 0.1)',
  },

  // Match score colors
  match: {
    excellent: '#10b981', // 80-100
    good: '#34d399',      // 60-79
    fair: '#fbbf24',      // 40-59
    poor: '#f43f5e',      // 0-39
  },
} as const;

export type ColorKey = keyof typeof colors;

/** Returns match score color based on score value */
export function getMatchColor(score: number): string {
  if (score >= 80) return colors.match.excellent;
  if (score >= 60) return colors.match.good;
  if (score >= 40) return colors.match.fair;
  return colors.match.poor;
}
