import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import axios from 'axios';
import { router } from 'expo-router';
import { create } from 'zustand';

const API_URL = 'http://192.168.1.123:5000/auth';

interface User {
  id?: string;
  name: string;
  email: string;
  avatar?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  biometricEnabled: boolean;
  userEmail: string | null;
  userPassword: string | null;

  restoreSession: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  enableBiometrics: (email: string, password: string) => Promise<void>;
  disableBiometrics: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  loading: true,
  biometricEnabled: false,
  userEmail: null,
  userPassword: null,

  /* ---------------------------------------------
     🪄 Restore Session (Auto Login)
  --------------------------------------------- */
  restoreSession: async () => {
    try {
      const savedToken = await AsyncStorage.getItem('token');
      const savedUser = await AsyncStorage.getItem('user');
      const biometricEnabled = (await AsyncStorage.getItem('biometricEnabled')) === 'true';

      let storedEmail = null;
      let storedPassword = null;
      if (biometricEnabled) {
        storedEmail = await SecureStore.getItemAsync('userEmail');
        storedPassword = await SecureStore.getItemAsync('userPassword');
      }

      if (savedToken && savedUser) {
        set({
          token: savedToken,
          user: JSON.parse(savedUser),
          biometricEnabled,
          userEmail: storedEmail,
          userPassword: storedPassword,
          loading: false,
        });
      } else {
        set({ loading: false });
      }
    } catch (err) {
      console.log('Error restoring session:', err);
      set({ loading: false });
    }
  },

  /* ---------------------------------------------
     🔐 Login
  --------------------------------------------- */
  login: async (email: string, password: string) => {
    try {
      const res = await axios.post(`${API_URL}/login`, { email, password });
      const { token, user } = res.data;

      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('user', JSON.stringify(user));

      set({ user, token, userEmail: email, userPassword: password });

      router.replace('/(tabs)'); // ✅ Go to main tabs
    } catch (err: any) {
      console.log('Login error:', err.response?.data || err.message);
      throw err;
    }
  },

  /* ---------------------------------------------
     🧾 Register
  --------------------------------------------- */
  register: async (name: string, email: string, password: string) => {
    try {
      const res = await axios.post(`${API_URL}/signup`, { name, email, password });
      const { token, user } = res.data;

      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('user', JSON.stringify(user));

      set({ user, token, userEmail: email, userPassword: password });
      router.replace('/profile'); // ✅ Go to profile setup
    } catch (err: any) {
      console.log('Signup error:', err.response?.data || err.message);
      throw err;
    }
  },

  /* ---------------------------------------------
     🚪 Logout
  --------------------------------------------- */
  logout: async () => {
    try {
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
      await AsyncStorage.removeItem('biometricEnabled');
      await SecureStore.deleteItemAsync('userEmail');
      await SecureStore.deleteItemAsync('userPassword');
      set({ user: null, token: null, biometricEnabled: false, userEmail: null, userPassword: null });
      router.replace('/login');
    } catch (err) {
      console.log('Logout error:', err);
    }
  },

  /* ---------------------------------------------
     🔒 Enable Biometrics
  --------------------------------------------- */
  enableBiometrics: async (email: string, password: string) => {
    try {
      await SecureStore.setItemAsync('userEmail', email);
      await SecureStore.setItemAsync('userPassword', password);
      await AsyncStorage.setItem('biometricEnabled', 'true');
      set({ biometricEnabled: true, userEmail: email, userPassword: password });
      console.log('✅ Biometrics enabled');
    } catch (err) {
      console.log('Error enabling biometrics:', err);
    }
  },

  /* ---------------------------------------------
     🚫 Disable Biometrics
  --------------------------------------------- */
  disableBiometrics: async () => {
    try {
      await AsyncStorage.setItem('biometricEnabled', 'false');
      await SecureStore.deleteItemAsync('userEmail');
      await SecureStore.deleteItemAsync('userPassword');
      set({ biometricEnabled: false, userEmail: null, userPassword: null });
      console.log('❌ Biometrics disabled');
    } catch (err) {
      console.log('Error disabling biometrics:', err);
    }
  },
}));
