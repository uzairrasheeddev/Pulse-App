// Emotion-based color palette
const COLORS = {
  // Primary emotion colors
  HAPPY: '#FFD93D', // Yellow
  SAD: '#4A90E2', // Blue
  ANGRY: '#E94E4E', // Red
  CALM: '#4CAF50', // Green
  EXCITED: '#FF7F50', // Coral/orange

  // Light mode colors
  LIGHT_BACKGROUND: '#FFFFFF',
  LIGHT_CARD: '#F5F5F5',
  LIGHT_TEXT: '#333333',
  LIGHT_SECONDARY_TEXT: '#666666',
  LIGHT_BORDER: '#E0E0E0',

  // Dark mode colors
  DARK_BACKGROUND: '#121212',
  DARK_CARD: '#1E1E1E',
  DARK_TEXT: '#FFFFFF',
  DARK_SECONDARY_TEXT: '#AAAAAA',
  DARK_BORDER: '#333333',

  // Common colors
  WHITE: '#FFFFFF',
  BLACK: '#000000',
  TRANSPARENT: 'transparent',
  OVERLAY: 'rgba(0, 0, 0, 0.5)',
  SHADOW: 'rgba(0, 0, 0, 0.1)',

  // Additional UI colors
  SUCCESS: '#4CAF50',
  ERROR: '#E94E4E',
  WARNING: '#FFB74D',
  INFO: '#4A90E2',
};

// Light theme configuration
export const lightTheme = {
  dark: false,
  colors: {
    // Base colors
    primary: COLORS.HAPPY,
    background: COLORS.LIGHT_BACKGROUND,
    card: COLORS.LIGHT_CARD,
    text: COLORS.LIGHT_TEXT,
    secondaryText: COLORS.LIGHT_SECONDARY_TEXT,
    border: COLORS.LIGHT_BORDER,
    notification: COLORS.ERROR,

    // Emotion colors
    happy: COLORS.HAPPY,
    sad: COLORS.SAD,
    angry: COLORS.ANGRY,
    calm: COLORS.CALM,
    excited: COLORS.EXCITED,

    // Status colors
    success: COLORS.SUCCESS,
    error: COLORS.ERROR,
    warning: COLORS.WARNING,
    info: COLORS.INFO,

    // UI elements
    shadow: COLORS.SHADOW,
    overlay: COLORS.OVERLAY,

    // Button colors
    buttonPrimary: COLORS.HAPPY,
    buttonSecondary: COLORS.LIGHT_CARD,
    buttonText: COLORS.LIGHT_TEXT,
    buttonTextLight: COLORS.WHITE,
  },
  spacing: {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    small: 8,
    medium: 12,
    large: 24,
    pill: 999,
  },
  typography: {
    fontFamily: {
      regular: 'Inter-Regular',
      medium: 'Inter-Medium',
      semiBold: 'Inter-SemiBold',
      bold: 'Inter-Bold',
    },
    fontSize: {
      xs: 12,
      s: 14,
      m: 16,
      l: 18,
      xl: 20,
      xxl: 24,
      xxxl: 32,
    },
  },
  // Add these properties for React Navigation compatibility
  fonts: {
    regular: {
      fontFamily: 'Inter-Regular',
      fontWeight: 'normal',
    },
    medium: {
      fontFamily: 'Inter-Medium',
      fontWeight: '500',
    },
    light: {
      fontFamily: 'Inter-Regular',
      fontWeight: '300',
    },
    thin: {
      fontFamily: 'Inter-Regular',
      fontWeight: '100',
    },
  },
};

// Dark theme configuration
export const darkTheme = {
  dark: true,
  colors: {
    // Base colors
    primary: COLORS.HAPPY,
    background: COLORS.DARK_BACKGROUND,
    card: COLORS.DARK_CARD,
    text: COLORS.DARK_TEXT,
    secondaryText: COLORS.DARK_SECONDARY_TEXT,
    border: COLORS.DARK_BORDER,
    notification: COLORS.ERROR,

    // Emotion colors
    happy: COLORS.HAPPY,
    sad: COLORS.SAD,
    angry: COLORS.ANGRY,
    calm: COLORS.CALM,
    excited: COLORS.EXCITED,

    // Status colors
    success: COLORS.SUCCESS,
    error: COLORS.ERROR,
    warning: COLORS.WARNING,
    info: COLORS.INFO,

    // UI elements
    shadow: COLORS.SHADOW,
    overlay: COLORS.OVERLAY,

    // Button colors
    buttonPrimary: COLORS.HAPPY,
    buttonSecondary: COLORS.DARK_CARD,
    buttonText: COLORS.DARK_TEXT,
    buttonTextLight: COLORS.WHITE,
  },
  spacing: {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    small: 8,
    medium: 12,
    large: 24,
    pill: 999,
  },
  typography: {
    fontFamily: {
      regular: 'Inter-Regular',
      medium: 'Inter-Medium',
      semiBold: 'Inter-SemiBold',
      bold: 'Inter-Bold',
    },
    fontSize: {
      xs: 12,
      s: 14,
      m: 16,
      l: 18,
      xl: 20,
      xxl: 24,
      xxxl: 32,
    },
  },
  // Add these properties for React Navigation compatibility
  fonts: {
    regular: {
      fontFamily: 'Inter-Regular',
      fontWeight: 'normal',
    },
    medium: {
      fontFamily: 'Inter-Medium',
      fontWeight: '500',
    },
    light: {
      fontFamily: 'Inter-Regular',
      fontWeight: '300',
    },
    thin: {
      fontFamily: 'Inter-Regular',
      fontWeight: '100',
    },
  },
};
