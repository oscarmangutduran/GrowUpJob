import React from 'react';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';

export default function IndexRoute() {
  const { session, userRole } = useAuth();
  if (!session) {
    return <Redirect href="/login" />;
  }
  return <Redirect href={(userRole === 'empresa' ? '/panel' : '/empleo') as any} />;
}
