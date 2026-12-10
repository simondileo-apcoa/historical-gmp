import { createTheme } from '@mui/material/styles';

/**
 * Theme extracted from adminui.dev.nucleus.valuespaces.io
 * Font: Roboto Condensed (primary), Roboto (fallback)
 * Palette: APCOA dark navy + blue accent system
 * Shape: 4px base border-radius
 */
export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2C66CC',
      dark: '#1A4FA8',
      light: '#EAF9D2',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#4E6A87',
      dark: '#001E46',
      light: '#D9DDE3',
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#D43852',
      dark: '#BC102D',
      light: '#F9B8C3',
      contrastText: '#FFFFFF',
    },
    warning: {
      main: '#FFA726',
      dark: '#FB8C00',
      light: '#FFCC80',
      contrastText: '#4A2500',
    },
    success: {
      main: '#78B51A',
      dark: '#238027',
      light: '#F1F6EA',
      contrastText: '#1B3A00',
    },
    info: {
      main: '#001E46',
      dark: '#001E46',
      light: '#D9DDE3',
      contrastText: '#FFFFFF',
    },
    text: {
      primary: '#001E46',
      secondary: '#335A7F',
      disabled: '#B2BBC7',
    },
    background: {
      default: '#F5F5F5',
      paper: '#FFFFFF',
    },
    divider: '#E6E9ED',
    action: {
      hover: 'rgba(0, 0, 0, 0.04)',
      selected: 'rgba(0, 0, 0, 0.08)',
      disabled: '#D9D9D8',
      disabledBackground: '#F2F2F2',
      focus: 'rgba(0, 0, 0, 0.12)',
      active: 'rgba(0, 0, 0, 0.54)',
    },
  },
  shape: { borderRadius: 4 },
  typography: {
    fontFamily: `'Roboto Condensed', Roboto, 'Helvetica Neue', Arial, sans-serif`,
    h1: { fontWeight: 500, fontSize: '2.5rem', lineHeight: 1.2 },
    h2: { fontWeight: 500, fontSize: '2.25rem', lineHeight: 1.2 },
    h3: { fontWeight: 500, fontSize: '2rem', lineHeight: 1.2 },
    h4: { fontWeight: 500, fontSize: '1.75rem', lineHeight: 1.2 },
    h5: { fontWeight: 500, fontSize: '1.5rem', lineHeight: 1.2 },
    h6: { fontWeight: 500, fontSize: '1.25rem', lineHeight: 1.2 },
    subtitle1: { fontWeight: 400, fontSize: '1rem', lineHeight: 1.4 },
    subtitle2: { fontWeight: 400, fontSize: '0.875rem', lineHeight: 1.4 },
    body1: { fontWeight: 400, fontSize: '1rem', lineHeight: 1.6 },
    body2: { fontWeight: 400, fontSize: '0.875rem', lineHeight: 1.6 },
    caption: { fontWeight: 400, fontSize: '0.75rem', lineHeight: 1.4 },
    overline: { fontWeight: 500, fontSize: '0.75rem', lineHeight: 2.66 },
    button: { textTransform: 'none', fontWeight: 500, fontSize: '1rem', lineHeight: 1.75 },
  },
  components: {
    MuiDrawer: {
      styleOverrides: { paper: { borderTopLeftRadius: 12, borderBottomLeftRadius: 12 } },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 8, boxShadow: 'none' },
        containedPrimary: {
          backgroundColor: '#2C66CC',
          '&:hover': { backgroundColor: '#052549' },
        },
      },
      defaultProps: { disableElevation: true },
    },
    MuiPaper: {
      styleOverrides: {
        root: { borderRadius: 4, boxShadow: 'none' },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 999, fontWeight: 500 },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500,
          fontSize: '0.875rem',
          minHeight: 44,
          color: '#335A7F',
          '&.Mui-selected': { color: '#2C66CC' },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: { backgroundColor: '#2C66CC', height: 3 },
      },
    },
  },
});

/** Blue-gray surface theme for the standalone historical lookup prototype. */
export const blueTheme = createTheme(lightTheme, {
  palette: {
    background: {
      default: '#E1E4E8',
      paper: '#F3F6FB',
    },
    divider: '#B8C8E1',
    action: {
      hover: 'rgba(44, 102, 204, 0.08)',
      selected: 'rgba(44, 102, 204, 0.14)',
    },
  },
});

/** Dark blue-charcoal theme with APCOA blue accents. */
export const greyTheme = createTheme(lightTheme, {
  palette: {
    mode: 'dark',
    primary: {
      main: '#2C66CC',
      light: '#5A8FE3',
      dark: '#1A4FA8',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#303A42',
      paper: '#2A3943',
    },
    text: {
      primary: '#F1F4F7',
      secondary: '#B8C5CE',
    },
    divider: '#526471',
    action: {
      hover: 'rgba(255, 255, 255, 0.07)',
      selected: 'rgba(44, 102, 204, 0.18)',
    },
  },
});

export type AppThemeMode = 'blue' | 'grey' | 'light';
export const theme = lightTheme;

export function getAppTheme(mode: AppThemeMode) {
  if (mode === 'light') return lightTheme;
  return mode === 'grey' ? greyTheme : blueTheme;
}

/** Component-specific tokens from the reference theme */
export const tokens = {
  sidebar: {
    bg: '#ECEDEE',
    itemSelectedBg: '#E8EFFC',
    itemSelectedHoverBg: '#D9E6FA',
    itemHoverBg: '#F0F2F5',
    itemActiveColor: '#2C66CC',
    itemInactiveColor: '#022047',
    iconColor: '#3E95E9',
    textColor: '#0C3559',
    roleColor: '#6B7A8D',
    utilityIconColor: '#6B7A8D',
    toggleBg: '#FFFFFF',
    toggleBorder: '#DCDFE3',
    toggleColor: '#8C99A8',
    cardBg: '#FFFFFF',
    cardBorder: '#E0E3E6',
    scrollbar: '#CCCCCC',
    width: 234,
  },
  layout: {
    appBg: '#ECEDEE',
    dividerColor: '#8B98A8',
  },
  button: {
    hoverBg: '#052549',
    disabledBg: '#E6EFFA',
  },
  alert: {
    lightErrorBg: '#FEE5EA',
    lightBorder: '#C21400',
  },
  dataGrid: {
    evenBg: 'rgba(245, 245, 245, 0.4)',
  },
  brand: {
    dark: '#022047',
  },
} as const;
