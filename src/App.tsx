import React from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { lightTheme, darkTheme } from './config/theme';
import AppRoutes from './routes/AppRoutes';
import { ThemeContextProvider, useThemeContext } from './context/ThemeContext';

// Componente interno que consome o contexto
const ThemedApp: React.FC = () => {
  const { isDark } = useThemeContext();

  return (
    <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
      <CssBaseline />
      <AppRoutes />
    </ThemeProvider>
  );
};

const App: React.FC = () => {
  return (
    <ThemeContextProvider>
      <ThemedApp />
    </ThemeContextProvider>
  );
};

export default App;