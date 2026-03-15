import React from 'react';
import { Avatar, type SxProps, type Theme } from '@mui/material';

interface UserAvatarProps {
  name: string;
  imageUrl?: string;
  sx?: SxProps<Theme>;
}

const getInitials = (name: string) => {
  if (!name) return 'U';
  const parts = name.split(' ');
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
};


const UserAvatar: React.FC<UserAvatarProps> = ({ name, imageUrl, sx }) => {
  return (
    <Avatar 
    src={imageUrl}
      sx={{ 
        bgcolor: (name || 'User'), 
        fontWeight: 'bold',
        ...sx 
      }}
      alt={name}
    >
      {!imageUrl && getInitials(name)}
    </Avatar>
  );
};

export default UserAvatar;