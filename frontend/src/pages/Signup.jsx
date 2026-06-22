import { useState, useContext } from 'react';
import { Container, Card, CardContent, TextField, Button, Typography, Box } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext.jsx';

export default function Signup() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('https://socialapp-7xpb.onrender.com/api/auth/signup', { username, email, password });
      
      // FIXED: Destructure user and token cleanly from the creation payload
      const { user, token } = res.data;
      login(user, token);
      
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Error during signup registration profile configuration');
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 6 }}>
      <Card sx={{ borderRadius: '16px', boxShadow: '0px 4px 20px rgba(0,0,0,0.05)' }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h5" align="center" sx={{ fontWeight: 800, mb: 3 }}>Create Account</Typography>
          <Box component="form" onSubmit={handleSubmit}>
            <TextField fullWidth label="Username" margin="normal" value={username} onChange={(e) => setUsername(e.target.value)} required />
            <TextField fullWidth label="Email Address" margin="normal" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <TextField fullWidth label="Password" type="password" margin="normal" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <Button type="submit" fullWidth variant="contained" color="primary" sx={{ mt: 3, mb: 2, borderRadius: '20px', textTransform: 'none', py: 1, fontWeight: 'bold' }}>
              Sign Up
            </Button>
            <Typography variant="body2" align="center" color="text.secondary">
              Already have an account? <Link to="/login" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 600 }}>Log in</Link>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}