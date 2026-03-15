import React from 'react';
import { Box, TextField, InputAdornment, List, ListItem, ListItemButton, Typography, Paper } from '@mui/material';
import { Search } from '@mui/icons-material';

const RightSide: React.FC = () => {
  const trends = [
    { title: 'Esportes · Assunto do Momento', topic: 'Copa do Mundo Feminina', tweets: '15,4 mil Tweets' },
    { title: 'Música · Assunto do Momento', topic: 'Novo Álbum da Divina Divina', tweets: '10,2 mil Tweets' },
    { title: 'Cinema · Assunto do Momento', topic: 'Filme de Super-Herói', tweets: '8 mil Tweets' },
    { title: 'Tecnologia · Assunto do Momento', topic: 'React e Vite', tweets: '5 mil Tweets' },
  ];

  return (
    <Box sx={{ py: 2, pl: 2, position: 'sticky', top: 0 }}>
      
      {/* Barra de Busca */}
      <TextField
        fullWidth
        placeholder="Buscar no Growtweet"
        variant="outlined"
        size="small"
        sx={{
          mb: 3,
          '& .MuiOutlinedInput-root': {
            borderRadius: '24px',
            backgroundColor: '#eff3f4',
            '& fieldset': { border: 'none' },
            '&.Mui-focused': {
                backgroundColor: '#fff',
                border: '1px solid #1d9bf0',
                 '& fieldset': { border: 'none' }
            }
          }
        }}

        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Search sx={{ color: '#536471' }} />
              </InputAdornment>
            ),
          }
        }}
      />

      {/* Bloco "O que está acontecendo" */}
      <Paper elevation={0} sx={{ backgroundColor: '#eff3f4', borderRadius: '16px', py: 1, overflow: 'hidden' }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', px: 2, py: 1 }}>
          O que está acontecendo
        </Typography>

        <List disablePadding>
          {trends.map((item, index) => (
            <ListItem key={index} disablePadding>
              <ListItemButton 
                sx={{ 
                  display: 'block', 
                  px: 2,
                  '&:hover': { backgroundColor: 'rgba(0,0,0,0.05)' } 
                }}
              >
                <Typography variant="caption" color="text.secondary" display="block">
                  {item.title}
                </Typography>
                <Typography variant="body2" fontWeight="bold" display="block" sx={{ my: 0.5 }}>
                  {item.topic}
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  {item.tweets}
                </Typography>
              </ListItemButton>
            </ListItem>
          ))}
          
          <ListItem disablePadding>
             <ListItemButton sx={{ py: 2 }}>
                <Typography variant="body2" color="primary">Mostrar mais</Typography>
             </ListItemButton>
          </ListItem>
        </List>
      </Paper>

      <Box sx={{ mt: 2, px: 2 }}>
        <Typography variant="caption" color="text.secondary">
          © 2026 Growtweet - Projeto Acadêmico
        </Typography>
      </Box>

    </Box>
  );
};

export default RightSide;