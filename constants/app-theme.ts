/**
 * Minimalistic theme for the note-taking app
 * Pure, flat design with no gradients
 */

export const AppTheme = {
  colors: {
    // Core colors
    white: '#FFFFFF',
    black: '#000000',
    
    // Greys
    lightGrey: '#F5F5F5',
    grey: '#EFEFEF',
    darkGrey: '#9E9E9E',
    
    // Accent
    red: '#FF0000',
    
    // Borders
    border: '#000000',
    borderLight: '#E0E0E0',
  },
  
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  
  borderRadius: {
    none: 0,
    sm: 8,
    md: 12,
    lg: 16,
    full: 9999,
  },
  
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    huge: 32,
    massive: 48,
  },
  
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  
  borderWidth: {
    thin: 1,
    medium: 2,
  },
};

