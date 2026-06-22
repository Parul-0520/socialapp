import { useContext } from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Container, IconButton } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import DarkModeIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeIcon from '@mui/icons-material/LightModeOutlined';
import { AuthContext } from '../context/AuthContext.jsx';
import { ColorModeContext } from '../App.jsx';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const colorMode = useContext(ColorModeContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AppBar 
      position="sticky" 
      sx={{ 
        backgroundColor: 'background.paper', 
        boxShadow: '0px 2px 4px rgba(0,0,0,0.04)', 
        borderBottom: '1px solid',
        borderColor: 'divider',
        backgroundImage: 'none'
      }}
    >
      <Container maxWidth="sm">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h5" component={Link} to="/" sx={{ textDecoration: 'none', color: 'text.primary', fontWeight: 800, letterSpacing: '-0.5px' }}>
            Social
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton 
              onClick={colorMode.toggleColorMode} 
              sx={{ 
                color: 'text.primary', 
                bgcolor: 'action.hover',
                '&:hover': { bgcolor: 'action.selected' }
              }}
            >
              {colorMode.darkMode ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>

            {user ? (
              <>
                <Button sx={{ color: 'text.secondary', textTransform: 'none' }} disabled>
                  {user.username}
                </Button>
                <Button variant="outlined" color="primary" size="small" sx={{ borderRadius: '20px', textTransform: 'none' }} onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button color="primary" component={Link} to="/login" sx={{ textTransform: 'none' }}>Login</Button>
                <Button variant="contained" color="primary" size="small" component={Link} to="/signup" sx={{ borderRadius: '20px', textTransform: 'none' }}>Signup</Button>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}