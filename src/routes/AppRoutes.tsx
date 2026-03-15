import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';

import Layout from '../components/Layout';
import Login from '../pages/Login/index';
import Signup from '../pages/Signup/index';
import Home from '../pages/Home/index';
import Profile from '../pages/Profile/index';
import Explore from '../pages/Explore/index';

const AppRoutes: React.FC = () => {

  const isLogged = useSelector((state: RootState) => state.auth.isLogged);

  return (
    <BrowserRouter>
      <Routes>
        {/* === ROTAS PÚBLICAS === */}        
        <Route 
          path="/login" 
          element={!isLogged ? <Login /> : <Navigate to="/" />} 
        />
        
        <Route 
          path="/signup" 
          element={!isLogged ? <Signup /> : <Navigate to="/" />} 
        />

        {/* === ROTAS PRIVADAS  === */}
        
        <Route path="/" element={isLogged ? <Layout /> : <Navigate to="/login" />}>
           
           {/* Rota Inicial (Feed) */}
           <Route index element={<Home />} />
           
           {/* Meu Perfil */}
           <Route path="/profile" element={<Profile />} />
           
           {/* Perfil de Outros Usuários */}
           <Route path="/users/:id" element={<Profile />} />
           
           {/* Página Explorar */}
           <Route path="/explore" element={<Explore />} />
        
        </Route>
        
        {/* === ROTA 404 === */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;