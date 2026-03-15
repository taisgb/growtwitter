import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { CalendarMonth } from '@mui/icons-material';
import UserAvatar from '../Shared/UserAvatar';
import FollowButton from '../Shared/FollowButton';
import { type User } from '../../types';

interface ProfileHeaderProps {
  user: User;
  followersCount: number;
  followingCount: number;
  isFollowing: boolean;
  onFollowChange: () => void;
}

const formatJoinDate = (): string => {
  return new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
};

const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  user,
  followersCount,
  followingCount,
  isFollowing,
  onFollowChange,
}) => {
  return (
    <Box sx={{ borderBottom: '1px solid #eee' }}>

      {/* Capa */}
      <Box sx={{ height: 200, backgroundColor: '#cfd9de' }} />

      {/* Área de Informações */}
      <Box sx={{ px: 2, pb: 2 }}>

        {/* Avatar e Botão Seguir */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mt: -6, mb: 2 }}>
          <Box sx={{ border: '4px solid white', borderRadius: '50%' }}>
            <UserAvatar name={user.name} sx={{ width: 130, height: 130, fontSize: '3rem' }} />
          </Box>

          <Box sx={{ mb: 2 }}>
            <FollowButton
              targetUserId={user.id}
              isFollowing={isFollowing}
              onToggleFollow={onFollowChange}
            />
          </Box>
        </Box>

        {/* Nome e @username */}
        <Typography variant="h5" fontWeight="bold">{user.name}</Typography>
        <Typography variant="body1" color="text.secondary" gutterBottom>
          @{user.username}
        </Typography>

        {/* Bio */}
        {user.bio && (
          <Typography variant="body1" sx={{ mt: 1, mb: 2 }}>
            {user.bio}
          </Typography>
        )}

        {/* Data de entrada */}
        <Stack direction="row" spacing={2} sx={{ mb: 2, color: 'text.secondary' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <CalendarMonth fontSize="small" sx={{ mr: 0.5 }} />
            <Typography variant="body2">Entrou em {formatJoinDate()}</Typography>
          </Box>
        </Stack>

        {/* Seguindo / Seguidores */}
        <Stack direction="row" spacing={3}>
          <Box sx={{ display: 'flex', gap: 0.5, cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}>
            <Typography fontWeight="bold">{followingCount}</Typography>
            <Typography color="text.secondary">Seguindo</Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 0.5, cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}>
            <Typography fontWeight="bold">{followersCount}</Typography>
            <Typography color="text.secondary">Seguidores</Typography>
          </Box>
        </Stack>

      </Box>
    </Box>
  );
};

export default ProfileHeader;
