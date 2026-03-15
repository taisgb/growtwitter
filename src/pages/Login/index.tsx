import React, { useState } from 'react';
import { Container, Paper, Typography, TextField, Button, Box, Alert } from '@mui/material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import type { AxiosError } from 'axios';
import api from '../../services/api';
import { login } from '../../store/modules/authSlice';

interface ApiErrorResponse {
  message?: string;
}

const Login: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();


  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const body = { username: identifier, password };

    try {
      const response = await api.post('/auth/login', body);

      const { authToken, authUser } = response.data.data

      if (!authToken || !authUser) {
        throw new Error('Resposta inválida do servidor.');
      }

      dispatch(login({ user: authUser, token: authToken }));
      navigate('/');

    } catch (err) {
      console.error(err);
      const axiosError = err as AxiosError<ApiErrorResponse>;
      const msg = axiosError.response?.data?.message || 'Falha no login. Verifique usuário e senha.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container maxWidth="xs">
      <Box sx={{ marginTop: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Paper
          elevation={3}
          sx={{ padding: 4, width: '100%', borderRadius: 3, display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <Typography
            component="h1"
            variant="h5"
            align="center"
            gutterBottom
            sx={{ fontWeight: 'bold', color: 'primary.main', mb: 1 }}
          >
            growtwitter
          </Typography>

          <Typography variant="h6" align="center" gutterBottom color="text.secondary">
            Entrar no Growtwitter
          </Typography>

          {error && <Alert severity="error" sx={{ width: '100%', mb: 2 }}>{error}</Alert>}

          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, width: '100%' }}>
            <TextField
              margin="normal"
              required
              fullWidth
              label="E-mail ou Username"
              autoComplete="username"
              autoFocus
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              label="Senha"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={isLoading}
              sx={{ mt: 3, mb: 2, borderRadius: 5, py: 1.2, fontWeight: 'bold', textTransform: 'none', fontSize: '1rem' }}
            >
              {isLoading ? 'Entrando...' : 'Entrar'}
            </Button>

            <Box sx={{ textAlign: 'center' }}>
              <RouterLink to="/signup" style={{ textDecoration: 'none' }}>
                <Typography
                  variant="body2"
                  sx={{ color: 'primary.main', fontWeight: 'bold', '&:hover': { textDecoration: 'underline' } }}
                >
                  Não tem uma conta? Inscreva-se
                </Typography>
              </RouterLink>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default Login;
