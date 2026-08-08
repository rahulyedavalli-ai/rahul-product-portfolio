import { createTheme } from '@mui/material/styles'

export const portfolioTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1647D8', dark: '#0E2F91', light: '#E8EEFF' },
    secondary: { main: '#15324B' },
    background: { default: '#F7F9FC', paper: '#FFFFFF' },
    text: { primary: '#102A43', secondary: '#52677B' },
    divider: '#DDE5ED',
  },
  typography: {
    fontFamily: 'Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: { fontSize: 'clamp(2.2rem, 7vw, 5.75rem)', lineHeight: 0.98, letterSpacing: '-0.055em', fontWeight: 650 },
    h2: { fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.08, letterSpacing: '-0.04em', fontWeight: 650 },
    h3: { fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', lineHeight: 1.18, letterSpacing: '-0.025em', fontWeight: 650 },
    h4: { fontSize: '1.15rem', lineHeight: 1.3, letterSpacing: '-0.015em', fontWeight: 650 },
    body1: { fontSize: '1rem', lineHeight: 1.7 },
    button: { fontWeight: 650, letterSpacing: '-0.01em', textTransform: 'none' },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 999, padding: '11px 20px', boxShadow: 'none' } } },
    MuiCard: { styleOverrides: { root: { backgroundImage: 'none', border: '1px solid #DDE5ED', boxShadow: '0 14px 40px rgba(16, 42, 67, 0.055)' } } },
    MuiChip: { styleOverrides: { root: { fontWeight: 700, letterSpacing: '0.02em' } } },
  },
})
