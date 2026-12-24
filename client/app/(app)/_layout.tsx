import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import { Slot, Tabs, usePathname, useRouter } from 'expo-router';
import { Briefcase, Landmark, BookOpen, Building2, User } from 'lucide-react-native';
import { DesktopTopNav, DesktopTabKey } from '../../src/components/common/DesktopTopNav';
import { useAuth } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';

const TAB_TO_PATH: Record<DesktopTabKey, string> = {
  Empleo: '/empleo',
  Público: '/publico',
  Cursos: '/cursos',
  Empresas: '/empresas',
  Perfil: '/perfil',
  Insignias: '/insignias',
};

function pathnameToTab(pathname: string): DesktopTabKey {
  if (pathname.startsWith('/publico')) return 'Público';
  if (pathname.startsWith('/cursos')) return 'Cursos';
  if (pathname.startsWith('/empresas')) return 'Empresas';
  if (pathname.startsWith('/perfil')) return 'Perfil';
  if (pathname.startsWith('/insignias')) return 'Insignias';
  return 'Empleo';
}

export default function AppGroupLayout() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  const pathname = usePathname();
  const router = useRouter();
  const { avatarUrl, userProfile } = useAuth();
  const { colors, isDark } = useTheme();

  if (isDesktop) {
    const activeTab = pathnameToTab(pathname);
    const fullName = `${userProfile.name} ${userProfile.last_name}`.trim() || 'Oscar Mangut Durán';
    const initials = fullName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase();

    return (
      <View style={{ flex: 1, backgroundColor: colors.bg }}>
        <DesktopTopNav
          activeTab={activeTab}
          userName={fullName}
          userRole={userProfile.headline || 'Cloud Architect'}
          userInitials={initials || 'OM'}
          avatarUrl={avatarUrl}
          onSelectTab={(tab) => router.push(TAB_TO_PATH[tab] as any)}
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
        tabBarActiveTintColor: '#3b82f6',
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
        name="empleo"
        options={{
          title: 'Empleo',
          headerTitle: 'GrowUpJob — Ofertas',
          tabBarIcon: ({ color, size }) => <Briefcase size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="publico"
        options={{
          title: 'Público',
          headerTitle: 'Empleo Público & BOE',
          tabBarIcon: ({ color, size }) => <Landmark size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="cursos"
        options={{
          title: 'Cursos',
          headerTitle: 'Cursos & Certificaciones',
          tabBarIcon: ({ color, size }) => <BookOpen size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="empresas"
        options={{
          title: 'Empresas',
          headerTitle: 'Directorio Antighosting',
          tabBarIcon: ({ color, size }) => <Building2 size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          headerTitle: 'Mi Perfil & CV',
          tabBarIcon: ({ color, size }) => <User size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="insignias"
        options={{
          href: null,
          title: 'Insignias',
          headerTitle: 'Insignias y Verificaciones',
        }}
      />
    </Tabs>
  );
}
