export const theme = {
  colors: {
    background: '#000000',
    surface: '#0A0A0A',
    surfaceAlt: '#111111',
    surfaceHover: '#0F0F0F',
    foreground: '#E5E5E5',
    text: '#E5E5E5',
    textMuted: '#A1A1A1',
    textDimmed: '#666666',
    border: 'rgba(255,255,255,0.08)',
    borderHover: 'rgba(255,255,255,0.12)',
    accent: '#3B82F6',
    accentHover: '#60A5FA',
    success: '#22C55E',
    warning: '#F59E0B',
    error: '#EF4444',
    glass: {
      background: 'rgba(255,255,255,0.04)',
      border: 'rgba(255,255,255,0.12)',
      surface: 'rgba(255,255,255,0.03)',
    }
  },
  spacing: {
    xs: '0.5rem',
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '3rem',
    '2xl': '4rem',
  },
  borderRadius: {
    sm: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.5rem',
  },
  typography: {
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
    },
    lineHeight: {
      tight: '1.25',
      normal: '1.5',
      relaxed: '1.75',
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    }
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
  easing: {
    primary: 'cubic-bezier(0.16, 1, 0.3, 1)',
    secondary: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
  durations: {
    fast: '200ms',
    normal: '300ms',
    slow: '500ms',
    slower: '800ms',
  }
}

export const glassmorphism = {
  panel: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.12)',
    backdropFilter: 'blur(20px)',
    borderRadius: '18px',
    padding: '48px',
  },
  card: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)',
    backdropFilter: 'blur(12px)',
    borderRadius: '16px',
    padding: '32px',
  },
  navigation: {
    background: 'rgba(0,0,0,0.6)',
    border: '1px solid rgba(255,255,255,0.08)',
    backdropFilter: 'blur(12px)',
  }
}