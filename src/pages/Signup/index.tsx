import React, { useState } from 'react';
import { Container, Paper, Typography, TextField, Button, Box, Alert } from '@mui/material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import api from '../../services/api';
import type { AxiosError } from 'axios';

interface ApiErrorResponse {
  message?: string;
}

const Signup: React.FC = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      await api.post('/auth/register', formData);
      setSuccess('Conta criada com sucesso! Redirecionando para o login...');
      setTimeout(() => navigate('/login'), 2000);

    } catch (err) {
      console.error(err);
      const axiosError = err as AxiosError<ApiErrorResponse>;
      const msg = axiosError.response?.data?.message || 'Erro ao criar conta. Verifique os dados.';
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
            sx={{ fontWeight: 'bold', color: 'primary.main', mb: 2 }}
          >
            Criar sua conta
          </Typography>

          {error && <Alert severity="error" sx={{ width: '100%', mb: 2 }}>{error}</Alert>}
          {success && <Alert severity="success" sx={{ width: '100%', mb: 2 }}>{success}</Alert>}

          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, width: '100%' }}>
            <TextField
              margin="normal"
              required
              fullWidth
              label="Nome Completo"
              name="name"
              autoFocus
              value={formData.name}
              onChange={handleChange}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              label="Username"
              name="username"
              placeholder="ex: pedrinho123"          
              value={formData.username}
              onChange={handleChange}
            />
          
            <TextField
              margin="normal"
              required
              fullWidth
              label="Senha"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
            />
            
            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={isLoading}
              sx={{ mt: 3, mb: 2, borderRadius: 5, py: 1.2, fontWeight: 'bold', textTransform: 'none', fontSize: '1rem' }}
            >
              {isLoading ? 'Cadastrando...' : 'Cadastrar'}
            </Button>

            <Box sx={{ textAlign: 'center' }}>
              <RouterLink to="/login" style={{ textDecoration: 'none' }}>
                <Typography 
                  variant="body2" 
                  sx={{ color: 'primary.main', fontWeight: 'bold', '&:hover': { textDecoration: 'underline' } }}
                >
                  Já tem uma conta? Entrar
                </Typography>
              </RouterLink>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default Signup;
