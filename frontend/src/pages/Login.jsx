import { useState, useContext } from 'react';
import { Container, Card, CardContent, TextField, Button, Typography, Box } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext.jsx';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 1. Send authentication payload to the backend login path
      const res = await axios.post('https://socialapp-7xpb.onrender.com/api/auth/login', { 
        email: email.trim(), 
        password: password 
      });
      
      // 2. Destructure the token and user variables returned by your controller
      const { user, token } = res.data;

      if (!token) {
        throw new Error("No token returned from server login endpoint");
      }
      
      // 3. Inject the clean data variables into your AuthContext state engine
      login(user, token);
      
      // 4. Redirect safely back to your feed page
      navigate('/');
    } catch (err) {
      console.error("Login component execution failure:", err);
      alert(err.response?.data?.message || 'Invalid email address or account password');
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}>
      <Card sx={{ borderRadius: '16px', boxShadow: '0px 4px 20px rgba(0,0,0,0.05)', backgroundColor: 'background.paper' }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" align="center" sx={{ fontWeight: 800, mb: 3, color: 'text.primary' }}>
            Welcome Back
          </Typography>
          <Box component="form" onSubmit={handleSubmit}>
            <TextField 
              fullWidth 
              label="Email Address" 
              margin="normal" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              sx={{ '& .MuiInputBase-input': { color: 'text.primary' } }}
            />
            <TextField 
              fullWidth 
              label="Password" 
              type="password" 
              margin="normal" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              sx={{ '& .MuiInputBase-input': { color: 'text.primary' } }}
            />
            <Button 
              type="submit" 
              fullWidth 
              variant="contained" 
              color="primary" 
              sx={{ mt: 3, mb: 2, borderRadius: '20px', textTransform: 'none', py: 1, fontWeight: 'bold' }}
            >
              Sign In
            </Button>
            <Typography variant="body2" align="center" color="text.secondary">
              Don't have an account? <Link to="/signup" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 600 }}>Sign up</Link>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}