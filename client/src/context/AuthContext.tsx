import React, { createContext, useContext, useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { supabase } from '../services/supabase';
import { getStoredAvatar, saveStoredAvatar } from '../services/avatarStorage';

const LOCAL_PROFILE_KEY = 'growupjob_user_profile';

export interface StoredUserProfile {
  name: string;
  last_name: string;
  email: string;
  headline: string;
}

const DEFAULT_USER_PROFILE: StoredUserProfile = {
  name: 'Oscar',
  last_name: 'Mangut Durán',
  email: 'oscar.mangut@growupjob.com',
  headline: 'Full Stack Engineer & Cloud Architect',
};

function getStoredUserProfile(): StoredUserProfile {
  if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
    try {
      const raw = localStorage.getItem(LOCAL_PROFILE_KEY);
      if (raw) {
        return { ...DEFAULT_USER_PROFILE, ...JSON.parse(raw) };
      }
    } catch {
      // ignore invalid JSON
    }
  }
  return DEFAULT_USER_PROFILE;
}

function saveStoredUserProfile(profile: StoredUserProfile) {
  if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
    localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(profile));
  }
}

interface AuthContextValue {
  session: any;
  loading: boolean;
  avatarUrl: string | null;
  setAvatarUrl: (url: string | null) => void;
  userProfile: StoredUserProfile;
  updateUserProfile: (updates: Partial<StoredUserProfile>) => void;
  loginDemo: () => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  session: null,
  loading: true,
  avatarUrl: null,
  setAvatarUrl: () => {},
  userProfile: DEFAULT_USER_PROFILE,
  updateUserProfile: () => {},
  loginDemo: () => {},
  logout: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [avatarUrl, setAvatarUrlState] = useState<string | null>(() => getStoredAvatar());
  const [userProfile, setUserProfileState] = useState<StoredUserProfile>(() => getStoredUserProfile());

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => subscription.unsubscribe();
  }, []);

  const setAvatarUrl = (url: string | null) => {
    setAvatarUrlState(url);
    saveStoredAvatar(url);
  };

  const updateUserProfile = (updates: Partial<StoredUserProfile>) => {
    setUserProfileState((prev) => {
      const next = { ...prev, ...updates };
      saveStoredUserProfile(next);
      return next;
    });
  };

  const loginDemo = () => {
    setSession({ user: { email: userProfile.email } });
  };

  const logout = async () => {
    setSession(null);
    await supabase.auth.signOut().catch(() => {});
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        loading,
        avatarUrl,
        setAvatarUrl,
        userProfile,
        updateUserProfile,
        loginDemo,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
