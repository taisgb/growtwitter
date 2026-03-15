import React from 'react';
import { Box, Container } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import RightSide from './RightSide';

const Layout: React.FC = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ display: 'flex', gap: 2 }}>
        
        {/* Coluna da Esquerda: Menu */}
        <Box sx={{ 
          width: 280, 
          flexShrink: 0,
          display: { xs: 'none', sm: 'block' } 
        }}>
          <Sidebar />
        </Box>

        {/* Coluna do Centro: Conteúdo */}
        <Box sx={{ 
          flex: 1,
          borderRight: '1px solid #eee',
          borderLeft: '1px solid #eee',
          minHeight: '100vh',
          minWidth: 0, 
        }}>
          <Outlet />
        </Box>

        {/* Coluna da Direita: Trending */}
        <Box sx={{ 
          width: 350, 
          flexShrink: 0,
          display: { xs: 'none', md: 'block' }
        }}>
          <RightSide />
        </Box>

      </Box>
    </Container>
  );
};

export default Layout;
