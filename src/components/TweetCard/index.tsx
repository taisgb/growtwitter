import React, { useState } from 'react';
import { Paper, Box, Typography, IconButton, Stack } from '@mui/material';
import { FavoriteBorder, Favorite, ChatBubbleOutline } from '@mui/icons-material';
import UserAvatar from '../Shared/UserAvatar';
import { type Tweet } from '../../types';
import api from '../../services/api';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';

interface TweetCardProps {
  tweet: Tweet;
}

const formatDate = (dateStr?: string): string => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMinutes < 60) return `${diffMinutes}min`;
  if (diffHours < 24) return `${diffHours}h`;
  if (diffDays < 7) return `${diffDays}d`;
  return date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' });
};

const TweetCard: React.FC<TweetCardProps> = ({ tweet }) => {
  const currentUser = useSelector((state: RootState) => state.auth.user);


  const author = tweet.user ?? tweet.author;

  const isLikedInitially = tweet.likes?.some((like) => like.userId === currentUser?.id) ?? false;

  const [liked, setLiked] = useState(isLikedInitially);
  const [likesCount, setLikesCount] = useState(tweet.likes?.length ?? 0);

  const handleLike = async () => {
    const newLikedState = !liked;
    setLiked(newLikedState);
    setLikesCount(prev => newLikedState ? prev + 1 : prev - 1);

    try {
      if (newLikedState) {
      
        await api.post('/likes', { tweetId: tweet.id });
      } else {
        
        await api.delete('/likes', { data: { tweetId: tweet.id } });
      }
    } catch (error) {
      console.error('Erro ao curtir', error);
      setLiked(!newLikedState);
      setLikesCount(prev => newLikedState ? prev - 1 : prev + 1);
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        padding: 2,
        borderBottom: '1px solid #eee',
        cursor: 'pointer',
        '&:hover': { backgroundColor: '#f7f9f9' }
      }}
    >
      <Box sx={{ display: 'flex', gap: 2 }}>
        <UserAvatar name={author?.name ?? 'U'} imageUrl={author?.imageUrl} />

        <Box sx={{ flexGrow: 1 }}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography variant="subtitle1" fontWeight="bold">
              {author?.name}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              @{author?.username}
            </Typography>
            {tweet.createdAt && (
              <Typography variant="body2" color="textSecondary">
                · {formatDate(tweet.createdAt)}
              </Typography>
            )}
          </Stack>

          <Typography variant="body1" sx={{ mt: 0.5, mb: 1, wordBreak: 'break-word' }}>
            {tweet.content}
          </Typography>

          <Stack direction="row" spacing={4} sx={{ mt: 1 }}>

            <Box sx={{ display: 'flex', alignItems: 'center', color: '#536471' }}>
              <IconButton size="small" sx={{ '&:hover': { color: '#1d9bf0', backgroundColor: 'rgba(29, 155, 240, 0.1)' } }}>
                <ChatBubbleOutline fontSize="small" />
              </IconButton>
              <Typography variant="caption" sx={{ ml: 0.5 }}>
                {tweet.replies?.length ?? 0}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', color: liked ? '#f91880' : '#536471' }}>
              <IconButton
                size="small"
                onClick={(e) => { e.stopPropagation(); handleLike(); }}
                sx={{ '&:hover': { color: '#f91880', backgroundColor: 'rgba(249, 24, 128, 0.1)' } }}
              >
                {liked ? <Favorite fontSize="small" color="error" /> : <FavoriteBorder fontSize="small" />}
              </IconButton>
              <Typography variant="caption" sx={{ ml: 0.5, color: liked ? '#f91880' : 'inherit' }}>
                {likesCount}
              </Typography>
            </Box>

          </Stack>
        </Box>
      </Box>
    </Paper>
  );
};

export default TweetCard;