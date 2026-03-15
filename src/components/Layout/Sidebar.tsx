import React, { useState } from 'react';
import { Box, List, ListItemButton, ListItemIcon, ListItemText, Button, Typography, Dialog, DialogTitle, DialogContent, IconButton, Tooltip } from '@mui/material';
import { Home, Tag, Person, Logout, DarkMode, LightMode } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/modules/authSlice';
import type { RootState } from '../../store';
import CreateTweet from '../CreateTweet';
import { useThemeContext } from '../../context/ThemeContext';

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const [openTweetDialog, setOpenTweetDialog] = useState(false);
  const { isDark, toggleTheme } = useThemeContext();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const menuItems = [
    { label: 'Página Inicial', icon: <Home />, path: '/' },
    { label: 'Explorar', icon: <Tag />, path: '/explore' },
    { label: 'Perfil', icon: <Person />, path: '/profile' },
  ];

  return (
    <Box sx={{ height: '100vh', padding: 2, display: 'flex', flexDirection: 'column' }}>

      {/* Logo + botão de tema */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, ml: 1 }}>
        <Typography variant="h5" color="primary" sx={{ fontWeight: 'bold' }}>
          Growtwitter
        </Typography>
        <Tooltip title={isDark ? 'Tema claro' : 'Tema escuro'}>
          <IconButton onClick={toggleTheme} size="small">
            {isDark ? <LightMode sx={{ color: 'warning.main' }} /> : <DarkMode />}
          </IconButton>
        </Tooltip>
      </Box>

      <List>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.path}
            onClick={() => navigate(item.path)}
            selected={location.pathname === item.path}
            sx={{
              borderRadius: '28px',
              mb: 1,
              '&.Mui-selected': { color: 'primary.main' }
            }}
          >
            <ListItemIcon sx={{ color: location.pathname === item.path ? 'primary.main' : 'inherit' }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.label}
              slotProps={{
                primary: { sx: { fontWeight: 'bold', fontSize: '1.2rem' } }
              }}
            />
          </ListItemButton>
        ))}

        <ListItemButton onClick={handleLogout} sx={{ borderRadius: '28px' }}>
          <ListItemIcon>
            <Logout color="error" />
          </ListItemIcon>
          <ListItemText
            primary="Sair"
            slotProps={{
              primary: { sx: { color: 'error.main', fontWeight: 'bold' } }
            }}
          />
        </ListItemButton>
      </List>

      <Button
        variant="contained"
        fullWidth
        size="large"
        onClick={() => setOpenTweetDialog(true)}
        sx={{ mt: 2, borderRadius: '28px', py: 1.5, fontWeight: 'bold' }}
      >
        Tweetar
      </Button>

      <Dialog
        open={openTweetDialog}
        onClose={() => setOpenTweetDialog(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle sx={{ fontWeight: 'bold' }}>Novo Tweet</DialogTitle>
        <DialogContent sx={{ p: 0 }}>
          <CreateTweet onTweetCreated={() => setOpenTweetDialog(false)} />
        </DialogContent>
      </Dialog>

      {user && (
        <Box
          sx={{ mt: 'auto', p: 1, borderRadius: 3, cursor: 'pointer', '&:hover': { bgcolor: 'rgba(0,0,0,0.05)' } }}
          onClick={() => navigate('/profile')}
        >
          <Typography variant="body2" fontWeight="bold">{user.name}</Typography>
          <Typography variant="caption" color="text.secondary">@{user.username}</Typography>
        </Box>
      )}
    </Box>
  );
};

export default Sidebar;