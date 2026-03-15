import React, { useState } from 'react';
import { Button, Snackbar, Alert } from '@mui/material';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';
import api from '../../services/api';

interface FollowButtonProps {
  targetUserId: string;
  isFollowing: boolean;
  onToggleFollow?: () => void;
}

const FollowButton: React.FC<FollowButtonProps> = ({ targetUserId, isFollowing, onToggleFollow }) => {
  const currentUser = useSelector((state: RootState) => state.auth.user);
  const [hover, setHover] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (currentUser?.id === targetUserId) {
    return null;
  }

  const handleFollowAction = async () => {
    setLoading(true);
    try {
      if (isFollowing) {
        await api.delete('/followers', { data: { userId: targetUserId } });
      } else {
        await api.post('/followers', { userId: targetUserId });
      }
      onToggleFollow?.();
    } catch (error) {
      console.error('Erro ao seguir/deixar de seguir', error);
      setErrorMsg('Erro ao realizar ação. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {isFollowing ? (
        <Button
          variant="outlined"
          color={hover ? 'error' : 'secondary'}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onClick={handleFollowAction}
          disabled={loading}
          sx={{
            borderRadius: 20,
            fontWeight: 'bold',
            textTransform: 'none',
            minWidth: 120,
            borderColor: hover ? 'error.main' : '#cfd9de',
            color: hover ? 'error.main' : 'text.primary',
          }}
        >
          {loading ? '...' : hover ? 'Deixar de seguir' : 'Seguindo'}
        </Button>
      ) : (
        <Button
          variant="contained"
          onClick={handleFollowAction}
          disabled={loading}
          sx={{
            borderRadius: 20,
            fontWeight: 'bold',
            textTransform: 'none',
            minWidth: 120,
            backgroundColor: '#0f1419',
            color: 'white',
            '&:hover': { backgroundColor: '#272c30' },
          }}
        >
          {loading ? '...' : 'Seguir'}
        </Button>
      )}

      <Snackbar
        open={!!errorMsg}
        autoHideDuration={4000}
        onClose={() => setErrorMsg('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="error" onClose={() => setErrorMsg('')}>
          {errorMsg}
        </Alert>
      </Snackbar>
    </>
  );
};

export default FollowButton;
