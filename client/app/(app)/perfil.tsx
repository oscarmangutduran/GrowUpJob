import React from 'react';
import { useRouter } from 'expo-router';
import PerfilScreen from '../../src/screens/main/PerfilScreen';
import { useAuth } from '../../src/context/AuthContext';

export default function PerfilRoute() {
  const router = useRouter();
  const { logout } = useAuth();

  return (
    <PerfilScreen
      onLogout={async () => {
        await logout();
        router.replace('/login');
      }}
    />
  );
}
