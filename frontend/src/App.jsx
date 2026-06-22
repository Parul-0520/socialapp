import { createContext, useState, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import Navbar from './components/Navbar.jsx';
import Feed from './pages/Feed.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import { CssBaseline, createTheme, ThemeProvider } from '@mui/material';

export const ColorModeContext = createContext({ toggleColorMode: () => {} });

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setDarkMode((prevMode) => !prevMode);
      },
      darkMode,
    }),
    [darkMode]
  );

  const appTheme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? 'dark' : 'light',
          primary: {
            main: '#007bff', // TaskPlanet Blue
          },
          secondary: {
            main: '#ff6b4a', // TaskPlanet Accent Orange
          },
          background: {
            default: darkMode ? '#121212' : '#f4f6f9',
            paper: darkMode ? '#1e1e1e' : '#ffffff',
          },
          text: {
            primary: darkMode ? '#ffffff' : '#2d3748',
            secondary: darkMode ? '#a0aec0' : '#718096',
          },
        },
        typography: {
          fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
        },
      }),
    [darkMode]
  );

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={appTheme}>
        <AuthProvider>
          <Router>
            <CssBaseline />
            <Navbar />
            <Routes>
              <Route path="/" element={<Feed />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
            </Routes>
          </Router>
        </AuthProvider>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;