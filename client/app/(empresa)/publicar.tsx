import React from 'react';
import { useRouter } from 'expo-router';
import EmpresaPublicarScreen from '../../src/screens/empresa/EmpresaPublicarScreen';

export default function EmpresaPublicarRoute() {
  const router = useRouter();
  return <EmpresaPublicarScreen onPublished={() => router.push('/ofertas' as any)} />;
}
