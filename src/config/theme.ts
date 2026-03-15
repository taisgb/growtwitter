
import { createTheme } from '@mui/material/styles';

// Cores comuns aos dois temas
const sharedColors = {
  primary: {
    main: '#1d9bf0', // Azul estilo Twitter
    contrastText: '#fff',
  },
  secondary: {
    main: '#eff3f4',
    contrastText: '#0f1419',
  },
};

// Tema Claro (Light)
export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    ...sharedColors,
    background: {
      default: '#ffffff',
      paper: '#ffffff',
    },
    text: {
      primary: '#0f1419',
      secondary: '#536471',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '20px',
          textTransform: 'none', 
          fontWeight: 700,
        },
      },
    },
  },
});

// Tema Escuro (Dark)
export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    ...sharedColors,
    background: {
      default: '#15202b',
      paper: '#15202b',
    },
    text: {
      primary: '#f7f9f9',
      secondary: '#8b98a5',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '20px',
          textTransform: 'none',
          fontWeight: 700,
        },
      },
    },
  },
});