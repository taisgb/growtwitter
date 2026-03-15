import React, { useEffect, useState } from 'react';
import { Box, Typography, CircularProgress, Alert } from '@mui/material';
import api from '../../services/api';
import TweetCard from '../../components/TweetCard';
import CreateTweet from '../../components/CreateTweet';
import type { Tweet } from '../../types';

const Home: React.FC = () => {
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchFeed = async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await api.get('/feed');
      const feedData = Array.isArray(response.data.data) ? response.data.data : [];
      setTweets(feedData);
    } catch (err) {
      console.error(err);
      setError('Não foi possível carregar o feed. Tente novamente mais tarde.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFeed();
  }, []);

  return (
    <Box sx={{ pb: 10 }}>
      
      {/* Cabeçalho Fixo */}
      <Box 
        sx={{ 
          position: 'sticky', 
          top: 0, 
          zIndex: 10, 
          backgroundColor: 'rgba(255, 255, 255, 0.85)', 
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid #eff3f4',
          px: 2, py: 1.5,
          cursor: 'pointer'
        }} 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <Typography variant="h6" fontWeight="bold">
          Página Inicial
        </Typography>
      </Box>

      {/* Componente de Criar Tweet */}
      <CreateTweet onTweetCreated={fetchFeed} />

      {/* Loading */}
      {isLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress size={30} />
        </Box>
      )}

      {/* Erro */}
      {error && (
        <Alert severity="error" sx={{ m: 2, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      {/* Feed Vazio */}
      {!isLoading && !error && tweets.length === 0 && (
        <Box sx={{ textAlign: 'center', mt: 4, px: 2 }}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Bem-vindo ao Growtweet!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Não há tweets para mostrar agora. <br />
            Que tal usar o campo acima para postar algo ou explorar novos perfis?
          </Typography>
        </Box>
      )}

      {/* Lista de Tweets */}
      {tweets.map((tweet) => (
        <TweetCard key={tweet.id} tweet={tweet} />
      ))}
    </Box>
  );
};

export default Home;
