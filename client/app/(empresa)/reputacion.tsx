import React from 'react';
import { useRouter } from 'expo-router';
import EmpresaReputacionScreen from '../../src/screens/empresa/EmpresaReputacionScreen';
import { useAuth } from '../../src/context/AuthContext';

export default function EmpresaReputacionRoute() {
  const router = useRouter();
  const { logout } = useAuth();
  return (
    <EmpresaReputacionScreen
      onLogout={async () => {
        await logout();
        router.replace('/login');
      }}
    />
  );
}
