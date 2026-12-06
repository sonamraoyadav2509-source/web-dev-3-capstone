
import {
  createContext,
  useContext,
  useState,
  useCallback
} from 'react';

import { authApi } from '../services/api';

const C = createContext(null);

export function AuthProvider({ children }) {

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('edu_user'));
    } catch {
      return null;
    }
  });

  // Normal Login
  async function login(data) {
    const result = await authApi.login(data);

    localStorage.setItem('edu_token', result.token);
    localStorage.setItem(
      'edu_user',
      JSON.stringify(result.user)
    );

    setUser(result.user);

    return result.user;
  }

  // Signup
  async function signup(data) {
    const result = await authApi.signup(data);

    localStorage.setItem('edu_token', result.token);
    localStorage.setItem(
      'edu_user',
      JSON.stringify(result.user)
    );

    setUser(result.user);

    return result.user;
  }

  // Google OAuth Callback
  const completeGoogleLogin = useCallback(async (token) => {
    if (!token) {
      throw new Error('Google authentication token missing');
    }

    // Save token before requesting user details
    localStorage.setItem('edu_token', token);

    try {
      const result = await authApi.me();

      if (!result.user) {
        throw new Error('User details not received');
      }

      localStorage.setItem(
        'edu_user',
        JSON.stringify(result.user)
      );

      setUser(result.user);

      return result.user;

    } catch (error) {
      localStorage.removeItem('edu_token');
      localStorage.removeItem('edu_user');
      setUser(null);

      throw error;
    }
  }, []);

  // Logout
  function logout() {
    localStorage.removeItem('edu_token');
    localStorage.removeItem('edu_user');

    setUser(null);
  }

  return (
    <C.Provider
      value={{
        user,
        login,
        signup,
        logout,
        completeGoogleLogin
      }}
    >
      {children}
    </C.Provider>
  );
}

export const useAuth = () => useContext(C);
