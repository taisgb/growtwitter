import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { type AuthState, type User } from '../../types/index';

const initialState: AuthState = {
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  token: localStorage.getItem('token') || null,
  isLogged: !!localStorage.getItem('token'),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isLogged = true;
      
      localStorage.setItem('user', JSON.stringify(action.payload.user));
      localStorage.setItem('token', action.payload.token);
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isLogged = false;
      
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    }
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;