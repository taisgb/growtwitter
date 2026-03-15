import React, { useEffect, useState } from 'react';
import { Box, CircularProgress, Alert, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';
import api from '../../services/api';
import TweetCard from '../../components/TweetCard';
import ProfileHeader from '../../components/ProfileHeader';
import type { User, Tweet } from '../../types';

const Profile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const currentUser = useSelector((state: RootState) => state.auth.user);
  
  const profileId = id ?? currentUser?.id;

  const [profileUser, setProfileUser] = useState<User | null>(null);
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [followersCount, setFollowersCount] = useState(0);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    if (!profileId) return;

    const fetchData = async () => {
      setIsLoading(true);
      setError('');

      try {
        const userResponse = await api.get(`/users/${profileId}`);
        setProfileUser(userResponse.data.data);

        const tweetsResponse = await api.get(`/users/${profileId}/tweets`);
        const list = Array.isArray(tweetsResponse.data.data) ? tweetsResponse.data.data : [];
        setTweets([...list].reverse());

      } catch (err) {
        console.error(err);
        setError('Erro ao carregar perfil.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [profileId]);

  const handleFollowChange = () => {
    setIsFollowing(prev => !prev);
    setFollowersCount(prev => isFollowing ? prev - 1 : prev + 1);
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !profileUser) {
    return <Alert severity="error" sx={{ m: 2 }}>{error || 'Usuário não encontrado'}</Alert>;
  }

  return (
    <Box sx={{ pb: 5 }}>
      {/* Cabeçalho Fixo */}
      <Box sx={{ 
        position: 'sticky', top: 0, zIndex: 10, 
        bgcolor: 'rgba(255,255,255,0.9)', 
        backdropFilter: 'blur(10px)', 
        px: 2, py: 1, 
        borderBottom: '1px solid #eee' 
      }}>
        <Typography variant="h6" fontWeight="bold">{profileUser.name}</Typography>
        <Typography variant="caption" display="block" color="text.secondary">
          {tweets.length} tweets
        </Typography>
      </Box>

      <ProfileHeader 
        user={profileUser}
        followersCount={followersCount}
        followingCount={0}
        isFollowing={isFollowing}
        onFollowChange={handleFollowChange}
      />

      {tweets.length === 0 ? (
        <Typography align="center" sx={{ mt: 4, color: 'text.secondary' }}>
          Este usuário ainda não postou nenhum tweet.
        </Typography>
      ) : (
        tweets.map((tweet) => (
          <TweetCard key={tweet.id} tweet={tweet} />
        ))
      )}
    </Box>
  );
};

export default Profile;
