import React from 'react';
import { useRouter } from 'expo-router';
import EmpresaOfertasScreen from '../../src/screens/empresa/EmpresaOfertasScreen';

export default function EmpresaOfertasRoute() {
  const router = useRouter();
  return (
    <EmpresaOfertasScreen
      onNavigate={(route) => router.push(`/${route}` as any)}
    />
  );
}
