import React, { createContext, useContext, useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { supabase } from '../services/supabase';
import { getStoredAvatar, saveStoredAvatar } from '../services/avatarStorage';

const LOCAL_PROFILE_KEY = 'growupjob_user_profile';
const LOCAL_ROLE_KEY = 'growupjob_user_role';
const LOCAL_COMPANY_KEY = 'growupjob_company_profile';

export type UserRole = 'candidato' | 'empresa';

export interface StoredCompanyProfile {
  nombre: string;
  sector: string;
  tamano: string;
  ubicacion: string;
  web: string;
  descripcion: string;
  logoUrl: string | null;
}

const DEFAULT_COMPANY_PROFILE: StoredCompanyProfile = {
  nombre: 'NexTech Solutions',
  sector: 'Cloud Engineering & DevOps',
  tamano: '250–500 empleados',
  ubicacion: 'Madrid, España · 100% Remoto',
  web: 'nextech.solutions',
  descripcion:
    'Autonomía de equipos, respuesta garantizada en menos de 24 horas y presupuesto anual individual para certificaciones.',
  logoUrl: null,
};

export interface StoredUserProfile {
  name: string;
  last_name: string;
  email: string;
  headline: string;
}

export interface EmployerJobOffer {
  id: string;
  title: string;
  salary: string;
  modality: string;
  jornada: string;
  status: 'Activa' | 'Borrador' | 'Cerrada';
  nuevos: number;
  revision: number;
  entrevista: number;
  finalistas: number;
  slaText: string;
  slaPercent: number;
  tags: string[];
  antighosting: boolean;
}

const DEFAULT_USER_PROFILE: StoredUserProfile = {
  name: 'Oscar',
  last_name: 'Mangut Durán',
  email: 'oscar.mangut@growupjob.com',
  headline: 'Full Stack Engineer & Cloud Architect',
};

const INITIAL_EMPLOYER_OFFERS: EmployerJobOffer[] = [
  {
    id: 'emp-1',
    title: 'Senior Full Stack Engineer',
    salary: '48K – 60K €',
    modality: '100% Remoto',
    jornada: 'Completa',
    status: 'Activa',
    nuevos: 14,
    revision: 12,
    entrevista: 5,
    finalistas: 2,
    slaText: '100% respondido < 14h',
    slaPercent: 96,
    tags: ['React', 'Node.js', 'TypeScript', 'AWS'],
    antighosting: true,
  },
  {
    id: 'emp-2',
    title: 'Administrador de Sistemas Linux & Cloud',
    salary: '44K – 54K €',
    modality: 'Híbrido Madrid',
    jornada: 'Completa',
    status: 'Activa',
    nuevos: 9,
    revision: 8,
    entrevista: 3,
    finalistas: 1,
    slaText: '100% respondido < 18h',
    slaPercent: 100,
    tags: ['Linux', 'Kubernetes', 'AWS', 'Redes'],
    antighosting: true,
  },
  {
    id: 'emp-3',
    title: 'Desarrollador de Apps (React Native)',
    salary: '42K – 55K €',
    modality: '100% Remoto',
    jornada: 'Completa',
    status: 'Activa',
    nuevos: 11,
    revision: 6,
    entrevista: 4,
    finalistas: 2,
    slaText: '⏱ 1 pendiente (8h restantes)',
    slaPercent: 92,
    tags: ['React Native', 'Expo', 'TypeScript', 'iOS'],
    antighosting: true,
  },
  {
    id: 'emp-4',
    title: 'Diseñador WordPress & WooCommerce',
    salary: '32K – 40K €',
    modality: '100% Remoto',
    jornada: 'Completa',
    status: 'Borrador',
    nuevos: 0,
    revision: 0,
    entrevista: 0,
    finalistas: 0,
    slaText: 'Pendiente de publicación',
    slaPercent: 0,
    tags: ['WordPress', 'WooCommerce', 'Elementor', 'PHP'],
    antighosting: true,
  },
];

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

function getStoredUserRole(): UserRole {
  if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
    const saved = localStorage.getItem(LOCAL_ROLE_KEY);
    if (saved === 'empresa' || saved === 'candidato') {
      return saved;
    }
  }
  return 'candidato';
}

function getStoredCompanyProfile(): StoredCompanyProfile {
  if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
    try {
      const raw = localStorage.getItem(LOCAL_COMPANY_KEY);
      if (raw) {
        return { ...DEFAULT_COMPANY_PROFILE, ...JSON.parse(raw) };
      }
    } catch {
      // ignore invalid JSON
    }
  }
  return DEFAULT_COMPANY_PROFILE;
}

function saveStoredCompanyProfile(profile: StoredCompanyProfile) {
  if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
    localStorage.setItem(LOCAL_COMPANY_KEY, JSON.stringify(profile));
  }
}

function saveStoredUserProfile(profile: StoredUserProfile) {
  if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
    localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(profile));
  }
}

function saveStoredUserRole(role: UserRole) {
  if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
    localStorage.setItem(LOCAL_ROLE_KEY, role);
  }
}

interface AuthContextValue {
  session: any;
  loading: boolean;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  avatarUrl: string | null;
  setAvatarUrl: (url: string | null) => void;
  userProfile: StoredUserProfile;
  updateUserProfile: (updates: Partial<StoredUserProfile>) => void;
  companyProfile: StoredCompanyProfile;
  updateCompanyProfile: (updates: Partial<StoredCompanyProfile>) => void;
  employerOffers: EmployerJobOffer[];
  addEmployerOffer: (offer: EmployerJobOffer) => void;
  loginDemo: (role?: UserRole) => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  session: null,
  loading: true,
  userRole: 'candidato',
  setUserRole: () => {},
  avatarUrl: null,
  setAvatarUrl: () => {},
  userProfile: DEFAULT_USER_PROFILE,
  updateUserProfile: () => {},
  companyProfile: DEFAULT_COMPANY_PROFILE,
  updateCompanyProfile: () => {},
  employerOffers: INITIAL_EMPLOYER_OFFERS,
  addEmployerOffer: () => {},
  loginDemo: () => {},
  logout: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRoleState] = useState<UserRole>(() => getStoredUserRole());
  const [avatarUrl, setAvatarUrlState] = useState<string | null>(() => getStoredAvatar());
  const [userProfile, setUserProfileState] = useState<StoredUserProfile>(() => getStoredUserProfile());
  const [companyProfile, setCompanyProfileState] = useState<StoredCompanyProfile>(() =>
    getStoredCompanyProfile()
  );
  const [employerOffers, setEmployerOffers] = useState<EmployerJobOffer[]>(INITIAL_EMPLOYER_OFFERS);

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

  const setUserRole = (role: UserRole) => {
    setUserRoleState(role);
    saveStoredUserRole(role);
  };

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

  const updateCompanyProfile = (updates: Partial<StoredCompanyProfile>) => {
    setCompanyProfileState((prev) => {
      const next = { ...prev, ...updates };
      saveStoredCompanyProfile(next);
      return next;
    });
  };

  const addEmployerOffer = (offer: EmployerJobOffer) => {
    setEmployerOffers((prev) => [offer, ...prev]);
  };

  const loginDemo = (role?: UserRole) => {
    const resolvedRole = role || userRole;
    setUserRole(resolvedRole);
    setSession({ user: { email: userProfile.email, role: resolvedRole } });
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
        userRole,
        setUserRole,
        avatarUrl,
        setAvatarUrl,
        userProfile,
        updateUserProfile,
        companyProfile,
        updateCompanyProfile,
        employerOffers,
        addEmployerOffer,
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
