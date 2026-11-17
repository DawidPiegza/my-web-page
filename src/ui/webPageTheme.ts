import type { ThemeOptions } from '@mui/material/styles'
import { createTheme, responsiveFontSizes } from '@mui/material/styles'

const commonSettings: ThemeOptions = {
  shape: {
    borderRadius: 8,
  },
  spacing: 8,
  breakpoints: {
    values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1800 },
  },
  typography: {
    fontFamily:
      '"Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: {
      fontWeight: 750,
      letterSpacing: '-0.04em',
      lineHeight: 1.08,
    },
    h2: {
      fontWeight: 720,
      letterSpacing: '-0.035em',
      lineHeight: 1.12,
    },
    h3: {
      fontWeight: 700,
      letterSpacing: '-0.025em',
      lineHeight: 1.18,
    },
    h4: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
      lineHeight: 1.22,
    },
    body1: {
      lineHeight: 1.65,
    },
    body2: {
      lineHeight: 1.6,
    },
    button: {
      fontWeight: 650,
      letterSpacing: '0.01em',
      textTransform: 'none',
    },
  },
}

// ===== KOLORY PODSTAWOWE - PALETA INFRASTRUCTURE & NETWORK ADMIN =====
const netPrimaryBlue = '#2563EB'
const netPrimaryDark = '#1D4ED8'
const netPrimaryLight = '#60A5FA'
const netPrimaryPale = '#DBEAFE'

const netSecondarySlate = '#334155'
const netSecondaryDark = '#1E293B'
const netSecondaryLight = '#64748B'

const white = '#FFFFFF'
const darkBase = '#0B1220'
const darkPaper = '#111B2E'
const darkBorder = '#34435A'

const lightBaseBg = '#F1F5F9'
const lightPaper = '#FFFFFF'
const lightBorder = '#CBD5E1'

const textDarkMain = '#0F172A'
const textDarkSecondary = '#475569'

const textLightMain = '#F8FAFC'
const textLightSecondary = '#B4C0D0'

const disabledGray = '#94A3B8'

const statusOnlineGreen = '#15803D'
const statusOnlineLight = '#4ADE80'
const statusOnlineDark = '#166534'

const statusDownRed = '#B91C1C'
const statusDownLight = '#F87171'
const statusDownDark = '#991B1B'

const statusWarningAmber = '#F59E0B'
const statusWarningLight = '#FCD34D'
const statusWarningDark = '#D97706'

const statusInfoCyan = '#0369A1'
const statusInfoLight = '#22D3EE'
const statusInfoDark = '#0E7490'

const sharedComponents = {
  MuiButtonBase: {
    styleOverrides: {
      root: {
        '&:focus-visible': {
          outline: '3px solid',
          outlineOffset: 2,
        },
      },
    },
  },
  MuiButton: {
    styleOverrides: {
      root: {
        minHeight: 44,
        paddingInline: 20,
      },
    },
  },
  MuiIconButton: {
    styleOverrides: {
      root: {
        minWidth: 44,
        minHeight: 44,
      },
    },
  },
  MuiStepIcon: {
    styleOverrides: {
      root: { width: 32, height: 32 },
      text: { fontSize: 15 },
    },
  },
  MuiStepLabel: {
    styleOverrides: {
      label: { fontSize: '1rem', lineHeight: 1.4 },
      alternativeLabel: { marginTop: 8 },
    },
  },
  MuiStepConnector: {
    styleOverrides: { root: { top: 10 } },
  },
  MuiStep: {
    styleOverrides: { root: { paddingInline: 4 } },
  },
  MuiListItemButton: {
    styleOverrides: {
      root: {
        minHeight: 44,
      },
    },
  },
} satisfies NonNullable<ThemeOptions['components']>

export const networkLightTheme = responsiveFontSizes(
  createTheme({
    ...commonSettings,
    components: {
      ...sharedComponents,
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            colorScheme: 'light',
            scrollPaddingTop: 72,
            textRendering: 'optimizeLegibility',
          },
          body: {
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
          },
          '::selection': {
            backgroundColor: netPrimaryPale,
            color: textDarkMain,
          },
          '.Mui-focusVisible, :focus-visible': {
            outlineColor: netPrimaryBlue,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            border: `1px solid ${lightBorder}`,
            boxShadow: '0 8px 24px rgba(15, 23, 42, 0.06)',
          },
        },
      },
    },
    palette: {
      mode: 'light',
      primary: {
        light: netPrimaryLight,
        main: netPrimaryBlue,
        dark: netPrimaryDark,
        contrastText: white,
      },
      secondary: {
        light: netSecondaryLight,
        main: netSecondarySlate,
        dark: netSecondaryDark,
        contrastText: white,
      },
      success: {
        light: statusOnlineLight,
        main: statusOnlineGreen,
        dark: statusOnlineDark,
        contrastText: white,
      },
      error: {
        light: statusDownLight,
        main: statusDownRed,
        dark: statusDownDark,
        contrastText: white,
      },
      warning: {
        light: statusWarningLight,
        main: statusWarningAmber,
        dark: statusWarningDark,
        contrastText: textDarkMain,
      },
      info: {
        light: statusInfoLight,
        main: statusInfoCyan,
        dark: statusInfoDark,
        contrastText: white,
      },
      background: {
        default: lightBaseBg,
        paper: lightPaper,
      },
      text: {
        primary: textDarkMain,
        secondary: textDarkSecondary,
      },
      divider: lightBorder,
      action: {
        active: netPrimaryBlue,
        hover: 'rgba(37, 99, 235, 0.08)',
        selected: 'rgba(37, 99, 235, 0.14)',
        focus: 'rgba(37, 99, 235, 0.24)',
        disabled: disabledGray,
        disabledBackground: 'rgba(15, 23, 42, 0.08)',
      },
    },
  }),
)

export const networkDarkTheme = responsiveFontSizes(
  createTheme({
    ...commonSettings,
    components: {
      ...sharedComponents,
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            colorScheme: 'dark',
            scrollPaddingTop: 72,
            textRendering: 'optimizeLegibility',
          },
          body: {
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
          },
          '::selection': {
            backgroundColor: '#1E3A5F',
            color: textLightMain,
          },
          '.Mui-focusVisible, :focus-visible': {
            outlineColor: netPrimaryLight,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: darkPaper,
            border: `1px solid ${darkBorder}`,
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.28)',
          },
        },
      },
    },
    palette: {
      mode: 'dark',
      primary: {
        light: '#93C5FD',
        main: netPrimaryLight,
        dark: '#3B82F6',
        contrastText: darkBase,
      },
      secondary: {
        light: '#CBD5E1',
        main: '#94A3B8',
        dark: '#64748B',
        contrastText: darkBase,
      },
      success: {
        light: statusOnlineLight,
        main: '#4ADE80',
        dark: statusOnlineGreen,
        contrastText: darkBase,
      },
      error: {
        light: statusDownLight,
        main: '#F87171',
        dark: statusDownRed,
        contrastText: darkBase,
      },
      warning: {
        light: statusWarningLight,
        main: statusWarningAmber,
        dark: statusWarningDark,
        contrastText: textDarkMain,
      },
      info: {
        light: statusInfoLight,
        main: '#38BDF8',
        dark: statusInfoCyan,
        contrastText: darkBase,
      },
      background: {
        default: darkBase,
        paper: darkPaper,
      },
      text: {
        primary: textLightMain,
        secondary: textLightSecondary,
      },
      divider: darkBorder,
      action: {
        active: netPrimaryLight,
        hover: 'rgba(248, 250, 252, 0.08)',
        selected: 'rgba(96, 165, 250, 0.18)',
        focus: 'rgba(96, 165, 250, 0.32)',
        disabled: '#77869B',
        disabledBackground: 'rgba(248, 250, 252, 0.1)',
      },
    },
  }),
)

export const changeTheme = (mode: 'light' | 'dark') => {
  return mode === 'light' ? networkLightTheme : networkDarkTheme
}
