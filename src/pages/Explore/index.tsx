import React, { useEffect, useState } from 'react';
import { Box, Typography, List, ListItem, ListItemText, ListItemAvatar, CircularProgress, Paper, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import UserAvatar from '../../components/Shared/UserAvatar';
import type { User } from '../../types';

const Explore: React.FC = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.get('/users');
        const userList = Array.isArray(response.data.data) ? response.data.data : [];
        setUsers(userList);
      } catch (error) {
        console.error('Erro ao buscar usuários', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleViewProfile = (userId: string) => {
    navigate(`/users/${userId}`);
  };

  return (
    <Box sx={{ pb: 5 }}>
      {/* Cabeçalho */}
      <Box sx={{ 
        position: 'sticky', top: 0, zIndex: 10, 
        bgcolor: 'rgba(255,255,255,0.85)', 
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #eee',
        px: 2, py: 1.5 
      }}>
        <Typography variant="h6" fontWeight="bold">Explorar</Typography>
      </Box>

      <Box sx={{ p: 2 }}>
        <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
          Quem seguir
        </Typography>

        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Paper elevation={0} variant="outlined" sx={{ borderRadius: 4, overflow: 'hidden', border: 'none' }}>
            <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
              
              {users.map((user) => (
                <ListItem 
                  key={user.id} 
                  alignItems="center"
                  sx={{ 
                    borderBottom: '1px solid #eff3f4',
                    cursor: 'pointer',
                    '&:hover': { bgcolor: 'rgba(0,0,0,0.03)' }
                  }}
                  onClick={() => handleViewProfile(user.id)}
                >
                  <ListItemAvatar>
                    <UserAvatar name={user.name} />
                  </ListItemAvatar>
                  
                  <ListItemText
                    primary={
                      <Typography variant="subtitle1" fontWeight="bold">
                        {user.name}
                      </Typography>
                    }
                    secondary={
                      <Typography variant="body2" color="text.secondary">
                        @{user.username}
                      </Typography>
                    }
                  />

                  <Button 
                    variant="outlined" 
                    size="small" 
                    sx={{ borderRadius: 20, textTransform: 'none', fontWeight: 'bold' }}
                    onClick={() => {                      
                      handleViewProfile(user.id);
                    }}
                  >
                    Ver perfil
                  </Button>
                </ListItem>
              ))}

              {users.length === 0 && (
                <Box sx={{ p: 3, textAlign: 'center' }}>
                  <Typography color="text.secondary">Nenhum usuário encontrado.</Typography>
                </Box>
              )}
            </List>
          </Paper>
        )}
      </Box>
    </Box>
  );
};

export default Explore;
