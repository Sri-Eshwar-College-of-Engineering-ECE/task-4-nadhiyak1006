import React, { createContext, useContext, useReducer, useEffect } from 'react';
import axios from '../services/api';

const AuthContext = createContext();

const initialState = {
  user: null,
  token: localStorage.getItem('token') || null,
  loading: true,
};

function authReducer(state, action) {
  switch (action.type) {
    case 'SET_AUTH':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        loading: false,
      };
    case 'LOGOUT':
      return {
        ...initialState,
        loading: false,
      };
    case 'LOADING':
      return { ...state, loading: true };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    if (state.token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${state.token}`;
      // Auto fetch user if token exists
      fetchCurrentUser();
    } else {
      dispatch({ type: 'SET_AUTH', payload: { user: null, token: null } });
    }
  }, [state.token]);

  const fetchCurrentUser = async () => {
    try {
      const response = await axios.get('/api/auth/me'); // Add endpoint if needed
      dispatch({ type: 'SET_AUTH', payload: { user: response.data.user, token: state.token } });
    } catch {
      localStorage.removeItem('token');
      dispatch({ type: 'LOGOUT' });
    }
  };

  const login = (token, user) => {
    localStorage.setItem('token', token);
    dispatch({ type: 'SET_AUTH', payload: { token, user } });
  };

  const logout = () => {
    localStorage.removeItem('token');
    dispatch({ type: 'LOGOUT' });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

