import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import useThemeMode from './hooks/useThemeMode';
import getTheme from './theme';
import './App.css';

function Root() {
  const { mode, toggleMode } = useThemeMode();
  const theme = React.useMemo(() => getTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App mode={mode} toggleMode={toggleMode} />
    </ThemeProvider>
  );
}

createRoot(document.getElementById('root')).render(<Root />);
