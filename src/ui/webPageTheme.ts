import type { ThemeOptions } from '@mui/material/styles'
import { createTheme } from '@mui/material/styles'

// Wspólne ustawienia dla wszystkich motywów
const commonSettings: ThemeOptions = {
  shape: {
    borderRadius: 6, // Lekko powiększony radius dla nowoczesnych paneli i kart dashboardu
  },
  typography: {
    fontFamily:
      '"JetBrains Mono", "-apple-system", "BlinkMacSystemFont", sans-serif',
  },
}

// ===== KOLORY PODSTAWOWE - PALETA INFRASTRUCTURE & NETWORK ADMIN =====
const netPrimaryBlue = '#2563EB' // Główny kolor marki - techniczny błękit sieciowy
const netPrimaryDark = '#1D4ED8' // Ciemniejszy błękit do hover stanów
const netPrimaryLight = '#60A5FA' // Jasny wariant dla ciemnego tła
const netPrimaryPale = '#DBEAFE' // Jasne tło podświetleń (selected)

const netSecondarySlate = '#334155' // Kolor poboczny - grafit serwerowni
const netSecondaryDark = '#1E293B' // Ciemny wariant grafitu
const netSecondaryLight = '#64748B' // Jasny wariant grafitu

const white = '#FFFFFF'
const darkBase = '#0B1220' // Głęboka granatowa baza dla Dark Mode
const darkPaper = '#111B2E' // Karty i panele w Dark Mode
const darkBorder = '#26354B' // Separatory w Dark Mode

const lightBaseBg = '#F1F5F9' // Jasne tło dashboardu
const lightPaper = '#FFFFFF' // Jasne karty
const lightBorder = '#CBD5E1' // Separatory w Light Mode

const textDarkMain = '#0F172A' // Główny tekst w trybie jasnym
const textDarkSecondary = '#475569' // Tekst poboczny w trybie jasnym

const textLightMain = '#F8FAFC' // Główny tekst w trybie ciemnym
const textLightSecondary = '#A8B6C8' // Tekst poboczny w trybie ciemnym

const disabledGray = '#94A3B8' // Wyłączone elementy

// ===== STATUSY SYSTEMOWE (DEDYKOWANE DLA SIECI I MONITORINGU) =====
const statusOnlineGreen = '#15803D' // UP / Online / Healthy
const statusOnlineLight = '#4ADE80'
const statusOnlineDark = '#166534'

const statusDownRed = '#B91C1C' // DOWN / Critical / Offline
const statusDownLight = '#F87171'
const statusDownDark = '#991B1B'

const statusWarningAmber = '#F59E0B' // High Load / Packet Loss / Warning
const statusWarningLight = '#FCD34D'
const statusWarningDark = '#D97706'

const statusInfoCyan = '#0369A1' // Latency / Info / Traffic Flow
const statusInfoLight = '#22D3EE'
const statusInfoDark = '#0E7490'

// ==========================================
// 1. MOTYW JASNY (Light Mode - Network Operations Center)
// ==========================================
export const networkLightTheme = createTheme({
  ...commonSettings,
  breakpoints: {
    values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1800 },
  },
  components: {
    MuiStepIcon: {
      styleOverrides: {
        root: { width: 33, height: 33 },
        text: { fontSize: 15.84 },
      },
    },
    MuiStepLabel: {
      styleOverrides: {
        label: { fontSize: '1.056rem', lineHeight: 1.3 },
        alternativeLabel: { marginTop: 5.28 },
      },
    },
    MuiStepConnector: {
      styleOverrides: { root: { top: 9 } },
    },
    MuiStep: {
      styleOverrides: { root: { paddingLeft: 4, paddingRight: 4 } },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: `1px solid ${lightBorder}`,
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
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
      hover: '#EFF6FF',
      selected: netPrimaryPale,
      disabled: disabledGray,
      disabledBackground: lightBaseBg,
    },
  },
})

// ==========================================
// 2. MOTYW CIEMNY (Dark Mode - NOC Control Room)
// ==========================================
export const networkDarkTheme = createTheme({
  ...commonSettings,
  breakpoints: {
    values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1800 },
  },
  components: {
    MuiStepIcon: {
      styleOverrides: {
        root: { width: 33, height: 33 },
        text: { fontSize: 15.84 },
      },
    },
    MuiStepLabel: {
      styleOverrides: {
        label: { fontSize: '1.056rem', lineHeight: 1.3 },
        alternativeLabel: { marginTop: 5.28 },
      },
    },
    MuiStepConnector: {
      styleOverrides: { root: { top: 9 } },
    },
    MuiStep: {
      styleOverrides: { root: { paddingLeft: 4, paddingRight: 4 } },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: darkPaper,
          border: `1px solid ${darkBorder}`,
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
        },
      },
    },
  },
  palette: {
    mode: 'dark',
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
      default: darkBase,
      paper: darkPaper,
    },
    text: {
      primary: textLightMain,
      secondary: textLightSecondary,
    },
    divider: darkBorder,
    action: {
      active: netPrimaryBlue,
      hover: netSecondaryDark,
      selected: '#1E3A5F',
      disabled: disabledGray,
      disabledBackground: darkBase,
    },
  },
})

export const changeTheme = (mode: 'light' | 'dark') => {
  return mode === 'light' ? networkLightTheme : networkDarkTheme
}
