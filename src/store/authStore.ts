import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AuthState} from '../types';
import * as api from '../api/api';
import * as Keychain from 'react-native-keychain';
import {sha256} from 'js-sha256';

export const useAuthStore = create<AuthState>()(
  persist(
    set => ({
      user: null,
      token: null,
      status: 'idle',
      error: undefined,
      login: async (username: string, password: string) => {
        try {
          set({status: 'loading', error: undefined});
          const localHash = await AsyncStorage.getItem(`user:${username}`);
          if (localHash) {
            const inputHash = sha256(password);
            if (inputHash !== localHash) {
              throw new Error('Invalid credentials');
            }
            const token = `local_${inputHash.slice(0, 24)}`;
            const expiresAt = Date.now() + 10 * 60 * 1000;
            set({user: {username}, token, expiresAt, status: 'idle'});
            try {
              await Keychain.resetGenericPassword({service: 'utrack-token'});
              await Keychain.setGenericPassword(username, token, {
                service: 'utrack-token',
                accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY,
                accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
              });
            } catch {}
            return;
          }
          const {user, token, expiresAt} = await api.login(username, password);
          set({user, token, expiresAt, status: 'idle'});
          try {
            await Keychain.resetGenericPassword({service: 'utrack-token'});
            await Keychain.setGenericPassword(username, token, {
              service: 'utrack-token',
              accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY,
              accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
            });
          } catch {}
        } catch (e: any) {
          set({status: 'failed', error: e?.message || 'Login failed'});
        }
      },
      register: async (username: string, password: string) => {
        const exists = await AsyncStorage.getItem(`user:${username}`);
        if (exists) {
          throw new Error('User already exists');
        }
        await AsyncStorage.setItem(`user:${username}`, sha256(password));
      },
      biometricLogin: async () => {
        const creds = await Keychain.getGenericPassword({
          service: 'utrack-token',
          authenticationPrompt: {
            title: 'Login with Biometrics',
            description: 'Authenticate to continue',
            cancel: 'Cancel',
          },
        });
        if (creds) {
          set({
            user: {username: creds.username},
            token: creds.password,
            expiresAt: Date.now() + 10 * 60 * 1000,
            status: 'idle',
          });
        } else {
          set({error: 'No biometric credentials saved'});
          throw new Error('No biometric credentials saved');
        }
      },
      logout: async () => {
        await api.logout();
        set({user: null, token: null});
      },
    }),
    {
      name: 'auth-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        user: state.user,
        token: state.token,
        expiresAt: state.expiresAt ?? null,
      }),
    },
  ),
);
