import React from 'react';
import { useRouter } from 'expo-router';
import EmpresaDashboardScreen from '../../src/screens/empresa/EmpresaDashboardScreen';

export default function EmpresaPanelRoute() {
  const router = useRouter();
  return (
    <EmpresaDashboardScreen
      onNavigate={(route) => router.push(`/${route}` as any)}
    />
  );
}
