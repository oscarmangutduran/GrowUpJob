import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
  ScrollView,
  Image,
} from 'react-native';
import {
  LayoutDashboard,
  Briefcase,
  Users,
  PlusCircle,
  Award,
  CheckCircle2,
  Bell,
  Sun,
  Moon,
  X,
  Clock,
  Calendar,
  MessageSquare,
  CheckCheck,
  LogOut,
} from 'lucide-react-native';
import { BrandLogo } from './BrandLogo';
import { useTheme } from '../../context/ThemeContext';

export type EmpresaTabKey = 'Panel' | 'Mis Ofertas' | 'Candidatos' | 'Publicar' | 'Reputación';

interface EmpresaNotif {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  targetTab: EmpresaTabKey;
  tone: 'red' | 'blue' | 'green';
}

const INITIAL_EMPRESA_NOTIFS: EmpresaNotif[] = [
  {
    id: 'en1',
    title: 'Alerta SLA (< 8h) · Oscar Mangut Durán',
    description: 'Candidato 98% Match para Senior Full Stack Engineer espera respuesta para mantener el sello 0% Ghosting.',
    time: 'Hace 20 min',
    read: false,
    targetTab: 'Candidatos',
    tone: 'red',
  },
  {
    id: 'en2',
    title: 'Entrevista Técnica hoy 16:00 CET',
    description: 'Laura Gómez Ruiz (Cloud & Kubernetes) · Enlace de Google Meet confirmado con CTO.',
    time: 'Hace 1 hora',
    read: false,
    targetTab: 'Panel',
    tone: 'blue',
  },
  {
    id: 'en3',
    title: 'Nueva reseña verificada (5.0 ★)',
    description: 'Un candidato de Senior Backend ha valorado vuestro feedback técnico constructivo.',
    time: 'Hace 3 horas',
    read: false,
    targetTab: 'Reputación',
    tone: 'green',
  },
];

interface EmpresaTopNavProps {
  activeTab: EmpresaTabKey;
  onSelectTab: (tab: EmpresaTabKey) => void;
  onLogout?: () => void;
  companyName?: string;
  companyRole?: string;
  companyInitials?: string;
  companyLogoUrl?: string | null;
}

const NAV_ITEMS: { key: EmpresaTabKey; label: string; Icon: React.ComponentType<{ size?: number; color?: string }> }[] = [
  { key: 'Panel', label: 'Panel', Icon: LayoutDashboard },
  { key: 'Mis Ofertas', label: 'Mis Ofertas', Icon: Briefcase },
  { key: 'Candidatos', label: 'Candidatos', Icon: Users },
  { key: 'Publicar', label: 'Publicar', Icon: PlusCircle },
  { key: 'Reputación', label: 'Reputación', Icon: Award },
];

export function EmpresaTopNav({
  activeTab,
  onSelectTab,
  onLogout,
  companyName = 'NexTech Solutions',
  companyRole = 'Portal RRHH',
  companyInitials = 'NT',
  companyLogoUrl = null,
}: EmpresaTopNavProps) {
  const { isDark, colors, toggleTheme } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);
  const [notifications, setNotifications] = useState<EmpresaNotif[]>(INITIAL_EMPRESA_NOTIFS);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleSelectNotification = (item: EmpresaNotif) => {
    setNotifications((prev) => prev.map((n) => (n.id === item.id ? { ...n, read: true } : n)));
    setModalVisible(false);
    onSelectTab(item.targetTab);
  };

  return (
    <View style={[styles.wrapper, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
      <View style={styles.inner}>
        {/* Brand */}
        <TouchableOpacity
          style={styles.brandRow}
          onPress={() => onSelectTab('Panel')}
          activeOpacity={0.85}
        >
          <BrandLogo size={34} />
          <View>
            <View style={styles.brandTitleRow}>
              <Text style={[styles.brandName, { color: colors.text }]}>
                GrowUp <Text style={{ color: '#2563eb' }}>Job</Text>
              </Text>
              <View style={styles.empresaBadge}>
                <Text style={styles.empresaBadgeText}>EMPRESAS</Text>
              </View>
            </View>
            <Text style={styles.brandSub}>PORTAL DE TALENTO & ANTIGHOSTING</Text>
          </View>
        </TouchableOpacity>

        {/* Center Nav */}
        <View style={styles.navLinks}>
          {NAV_ITEMS.map(({ key, label, Icon }) => {
            const isActive = activeTab === key;
            return (
              <TouchableOpacity
                key={key}
                style={[
                  styles.navItem,
                  isActive && (isDark ? styles.navItemActiveDark : styles.navItemActive),
                ]}
                onPress={() => onSelectTab(key)}
                activeOpacity={0.75}
              >
                <Icon
                  size={15}
                  color={isActive ? (isDark ? '#60a5fa' : '#2563eb') : colors.textMuted}
                />
                <Text
                  style={[
                    styles.navItemText,
                    { color: colors.textSecondary },
                    isActive && { color: isDark ? '#60a5fa' : '#2563eb', fontWeight: '700' },
                  ]}
                >
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Right Actions */}
        <View style={styles.rightActions}>
          <TouchableOpacity
            style={[styles.verifiedPill, isDark && styles.verifiedPillDark]}
            onPress={() => onSelectTab('Reputación')}
            activeOpacity={0.8}
          >
            <CheckCircle2 size={14} color={isDark ? '#34d399' : '#059669'} />
            <Text style={[styles.verifiedPillText, isDark && { color: '#34d399' }]}>
              0% Ghosting · Auditada
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.iconBtn, isDark && styles.iconBtnDark]}
            onPress={toggleTheme}
            activeOpacity={0.75}
          >
            {isDark ? <Sun size={17} color="#fbbf24" /> : <Moon size={17} color="#475569" />}
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.iconBtn,
              isDark && styles.iconBtnDark,
              modalVisible && (isDark ? styles.bellActiveDark : styles.bellActive),
            ]}
            onPress={() => setModalVisible(true)}
            activeOpacity={0.75}
          >
            <Bell size={17} color={modalVisible ? '#2563eb' : colors.textSecondary} />
            {unreadCount > 0 && (
              <View style={styles.bellBadge}>
                <Text style={styles.bellBadgeText}>{unreadCount}</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.companyPill,
              { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
            ]}
            onPress={() => onSelectTab('Reputación')}
            activeOpacity={0.8}
          >
            <View style={styles.avatarCircle}>
              {companyLogoUrl ? (
                <Image source={{ uri: companyLogoUrl }} style={styles.avatarImage} />
              ) : (
                <Text style={styles.avatarText}>{companyInitials}</Text>
              )}
            </View>
            <View>
              <Text style={[styles.companyName, { color: colors.text }]}>{companyName}</Text>
              <Text style={[styles.companyRole, { color: colors.textMuted }]}>{companyRole}</Text>
            </View>
          </TouchableOpacity>

          {onLogout && (
            <TouchableOpacity
              style={[styles.iconBtn, isDark && styles.iconBtnDark]}
              onPress={onLogout}
              activeOpacity={0.75}
            >
              <LogOut size={16} color={isDark ? '#fb7185' : '#e11d48'} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Employer Notifications Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
          <Pressable
            style={[styles.modalCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={[styles.modalHeader, { borderBottomColor: colors.borderLight }]}>
              <View style={styles.modalTitleRow}>
                <Bell size={18} color="#2563eb" />
                <Text style={[styles.modalTitle, { color: colors.text }]}>Alertas de Empresa</Text>
                {unreadCount > 0 && (
                  <View style={styles.modalCountPill}>
                    <Text style={styles.modalCountText}>{unreadCount} nuevas</Text>
                  </View>
                )}
              </View>
              <TouchableOpacity
                style={[styles.closeBtn, { backgroundColor: colors.surfaceAlt }]}
                onPress={() => setModalVisible(false)}
              >
                <X size={18} color={colors.textMuted} />
              </TouchableOpacity>
            </View>

            <View
              style={[
                styles.modalSubBar,
                { backgroundColor: colors.surfaceAlt, borderBottomColor: colors.borderLight },
              ]}
            >
              <Text style={[styles.modalSubText, { color: colors.textMuted }]}>
                Avisos SLA, entrevistas y reseñas
              </Text>
              {unreadCount > 0 && (
                <TouchableOpacity style={styles.markAllBtn} onPress={handleMarkAllRead}>
                  <CheckCheck size={14} color="#3b82f6" />
                  <Text style={styles.markAllText}>Marcar todas como leídas</Text>
                </TouchableOpacity>
              )}
            </View>

            <ScrollView style={styles.notifScroll} contentContainerStyle={styles.notifList}>
              {notifications.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.notifCard,
                    { backgroundColor: colors.surface, borderColor: colors.borderLight },
                    !item.read && (isDark ? styles.notifUnreadDark : styles.notifUnread),
                  ]}
                  onPress={() => handleSelectNotification(item)}
                  activeOpacity={0.8}
                >
                  <View
                    style={[
                      styles.notifIconBox,
                      {
                        backgroundColor:
                          item.tone === 'red'
                            ? '#fef2f2'
                            : item.tone === 'green'
                            ? '#ecfdf5'
                            : '#eff6ff',
                      },
                    ]}
                  >
                    {item.tone === 'red' ? (
                      <Clock size={16} color="#dc2626" />
                    ) : item.tone === 'green' ? (
                      <MessageSquare size={16} color="#059669" />
                    ) : (
                      <Calendar size={16} color="#2563eb" />
                    )}
                  </View>
                  <View style={{ flex: 1 }}>
                    <View style={styles.notifTopRow}>
                      <Text
                        style={[
                          styles.notifTitle,
                          { color: colors.textSecondary },
                          !item.read && { color: colors.text, fontWeight: '800' },
                        ]}
                      >
                        {item.title}
                      </Text>
                      {!item.read && <View style={styles.unreadDot} />}
                    </View>
                    <Text style={[styles.notifDesc, { color: colors.textMuted }]}>{item.description}</Text>
                    <Text style={styles.notifTime}>{item.time}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <View style={[styles.modalFooter, { borderTopColor: colors.borderLight }]}>
              <TouchableOpacity
                style={styles.footerCloseBtn}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.footerCloseText}>Cerrar</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderBottomWidth: 1,
    width: '100%',
    zIndex: 20,
  },
  inner: {
    maxWidth: 1280,
    width: '100%',
    alignSelf: 'center',
    height: 68,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  brandName: {
    fontSize: 15,
    fontWeight: '800',
  },
  empresaBadge: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
  },
  empresaBadgeText: {
    color: '#ffffff',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  brandSub: {
    fontSize: 8.5,
    fontWeight: '700',
    color: '#64748b',
    letterSpacing: 0.5,
    marginTop: 1,
  },
  navLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  navItemActive: {
    backgroundColor: '#eff6ff',
  },
  navItemActiveDark: {
    backgroundColor: 'rgba(59, 130, 246, 0.16)',
  },
  navItemText: {
    fontSize: 13,
    fontWeight: '600',
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  verifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 10,
  },
  verifiedPillDark: {
    backgroundColor: 'rgba(16, 185, 129, 0.14)',
    borderColor: 'rgba(52, 211, 153, 0.3)',
  },
  verifiedPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#047857',
  },
  iconBtn: {
    position: 'relative',
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnDark: {
    backgroundColor: '#1e293b',
    borderColor: '#334155',
  },
  bellActive: {
    backgroundColor: '#eff6ff',
    borderColor: '#bfdbfe',
  },
  bellActiveDark: {
    backgroundColor: 'rgba(59, 130, 246, 0.18)',
    borderColor: '#3b82f6',
  },
  bellBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#ef4444',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  bellBadgeText: {
    color: '#ffffff',
    fontSize: 9.5,
    fontWeight: '800',
  },
  companyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    borderWidth: 1,
    borderRadius: 24,
    paddingVertical: 4,
    paddingLeft: 5,
    paddingRight: 12,
  },
  avatarCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '800',
  },
  companyName: {
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 15,
  },
  companyRole: {
    fontSize: 10,
    lineHeight: 13,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    borderRadius: 18,
    borderWidth: 1,
    width: '100%',
    maxWidth: 480,
    maxHeight: '80%',
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  modalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  modalCountPill: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  modalCountText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2563eb',
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalSubBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderBottomWidth: 1,
    flexWrap: 'wrap',
    gap: 8,
  },
  modalSubText: {
    fontSize: 12,
  },
  markAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  markAllText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2563eb',
  },
  notifScroll: {
    maxHeight: 360,
  },
  notifList: {
    padding: 16,
    gap: 10,
  },
  notifCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  notifUnread: {
    backgroundColor: '#f8faff',
    borderColor: '#dbeafe',
  },
  notifUnreadDark: {
    backgroundColor: '#172554',
    borderColor: '#1e3a8a',
  },
  notifIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 4,
  },
  notifTitle: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '700',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2563eb',
  },
  notifDesc: {
    fontSize: 12.5,
    lineHeight: 18,
    marginBottom: 6,
  },
  notifTime: {
    fontSize: 11,
    color: '#94a3b8',
    fontWeight: '600',
  },
  modalFooter: {
    borderTopWidth: 1,
    paddingHorizontal: 22,
    paddingVertical: 14,
    alignItems: 'flex-end',
  },
  footerCloseBtn: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 9,
  },
  footerCloseText: {
    color: '#ffffff',
    fontSize: 12.5,
    fontWeight: '700',
  },
});
