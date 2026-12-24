import React from 'react';
import { useRouter } from 'expo-router';
import EmpleoScreen from '../../src/screens/main/EmpleoScreen';

export default function EmpleoRoute() {
  const router = useRouter();
  const navigationAdapter = {
    navigate: (route: string) => {
      if (route === 'Insignias') router.push('/insignias');
      else if (route === 'Perfil') router.push('/perfil');
      else if (route === 'Empresas') router.push('/empresas');
      else if (route === 'Cursos') router.push('/cursos');
      else if (route === 'Público') router.push('/publico');
    },
  };

  return <EmpleoScreen navigation={navigationAdapter} />;
}
