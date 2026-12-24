import React from 'react';
import { useRouter } from 'expo-router';
import RegisterScreen from '../src/screens/auth/RegisterScreen';
import { useAuth } from '../src/context/AuthContext';

export default function RegisterRoute() {
  const router = useRouter();
  const { loginDemo } = useAuth();

  return (
    <RegisterScreen
      onRegisterSuccess={() => {
        loginDemo();
        router.replace('/empleo');
      }}
      onNavigateToLogin={() => router.push('/login')}
    />
  );
}
