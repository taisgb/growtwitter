import React, { useState } from 'react';
import { Paper, Box, TextField, Button } from '@mui/material';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';
import UserAvatar from '../Shared/UserAvatar';
import api from '../../services/api';

interface CreateTweetProps {
  onTweetCreated?: () => void;
}

const CreateTweet: React.FC<CreateTweetProps> = ({ onTweetCreated }) => {
  const user = useSelector((state: RootState) => state.auth.user);
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleTweet = async () => {
    if (!content.trim()) return;

    setIsLoading(true);
    try {
      await api.post('/tweets', {content});
      setContent('');
      onTweetCreated?.(); 
    } catch (error) {
      console.error('Erro ao tweetar', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleTweet();
    }
  };

  return (
    <Paper sx={{ padding: 2, borderBottom: '1px solid #eee' }} elevation={0}>
      <Box sx={{ display: 'flex', gap: 2 }}>
        <UserAvatar name={user?.name ?? 'User'} />
        
        <Box sx={{ flexGrow: 1 }}>
          <TextField
            fullWidth
            multiline
            rows={2}
            placeholder="O que está acontecendo?"
            variant="standard"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            inputProps={{ maxLength: 280 }}
          />
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
            <Box /> 
            <Button 
              variant="contained" 
              disabled={!content.trim() || isLoading}
              onClick={handleTweet}
              sx={{ borderRadius: 5, fontWeight: 'bold' }}
            >
              {isLoading ? 'Postando...' : 'Tweetar'}
            </Button>
          </Box>
        </Box>
      </Box>
    </Paper>
  );
};

export default CreateTweet;
