import React from 'react';
import { useRouter } from 'expo-router';
import RegisterScreen from '../src/screens/auth/RegisterScreen';
import { useAuth } from '../src/context/AuthContext';

export default function RegisterRoute() {
  const router = useRouter();
  const { loginDemo } = useAuth();

  return (
    <RegisterScreen
      onRegisterSuccess={(role = 'candidato') => {
        loginDemo(role);
        router.replace((role === 'empresa' ? '/panel' : '/empleo') as any);
      }}
      onNavigateToLogin={() => router.push('/login')}
    />
  );
}
