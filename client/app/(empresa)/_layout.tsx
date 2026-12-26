import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import { Slot, Tabs, usePathname, useRouter } from 'expo-router';
import { LayoutDashboard, Briefcase, Users, PlusCircle, Award } from 'lucide-react-native';
import { EmpresaTopNav, EmpresaTabKey } from '../../src/components/common/EmpresaTopNav';
import { useAuth } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';

const TAB_TO_PATH: Record<EmpresaTabKey, string> = {
  Panel: '/panel',
  'Mis Ofertas': '/ofertas',
  Candidatos: '/candidatos',
  Publicar: '/publicar',
  Reputación: '/reputacion',
};

function pathnameToTab(pathname: string): EmpresaTabKey {
  if (pathname.startsWith('/ofertas')) return 'Mis Ofertas';
  if (pathname.startsWith('/candidatos')) return 'Candidatos';
  if (pathname.startsWith('/publicar')) return 'Publicar';
  if (pathname.startsWith('/reputacion')) return 'Reputación';
  return 'Panel';
}

export default function EmpresaGroupLayout() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  const pathname = usePathname();
  const router = useRouter();
  const { logout, companyProfile } = useAuth();
  const { colors, isDark } = useTheme();

  const handleLogout = async () => {
    await logout();
    router.replace('/login');
  };

  if (isDesktop) {
    const activeTab = pathnameToTab(pathname);
    const initials = (companyProfile.nombre || 'NT')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();

    return (
      <View style={{ flex: 1, backgroundColor: colors.bg }}>
        <EmpresaTopNav
          activeTab={activeTab}
          companyName={companyProfile.nombre}
          companyRole={companyProfile.sector || 'Portal RRHH'}
          companyInitials={initials || 'NT'}
          companyLogoUrl={companyProfile.logoUrl}
          onSelectTab={(tab) => router.push(TAB_TO_PATH[tab] as any)}
          onLogout={handleLogout}
        />
        <View style={{ flex: 1, backgroundColor: colors.bg }}>
          <Slot />
        </View>
      </View>
    );
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: colors.surface },
        headerTitleStyle: { fontWeight: '800', color: colors.text, fontSize: 17 },
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: isDark ? '#94a3b8' : '#64748b',
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
        },
      }}
    >
      <Tabs.Screen
        name="panel"
        options={{
          title: 'Panel',
          headerTitle: 'GrowUpJob Empresas',
          tabBarIcon: ({ color, size }) => <LayoutDashboard size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="ofertas"
        options={{
          title: 'Ofertas',
          headerTitle: 'Mis Ofertas Publicadas',
          tabBarIcon: ({ color, size }) => <Briefcase size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="candidatos"
        options={{
          title: 'Candidatos',
          headerTitle: 'Pipeline ATS',
          tabBarIcon: ({ color, size }) => <Users size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="publicar"
        options={{
          title: 'Publicar',
          headerTitle: 'Publicar Oferta',
          tabBarIcon: ({ color, size }) => <PlusCircle size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="reputacion"
        options={{
          title: 'Reputación',
          headerTitle: 'Sello Antighosting',
          tabBarIcon: ({ color, size }) => <Award size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
