import React from 'react';
import { useRouter } from 'expo-router';
import LoginScreen from '../src/screens/auth/LoginScreen';
import { useAuth } from '../src/context/AuthContext';

export default function LoginRoute() {
  const router = useRouter();
  const { loginDemo } = useAuth();

  return (
    <LoginScreen
      onLoginSuccess={() => {
        loginDemo();
        router.replace('/empleo');
      }}
      onNavigateToRegister={() => router.push('/registro')}
    />
  );
}
