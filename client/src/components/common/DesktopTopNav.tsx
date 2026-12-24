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
  Briefcase,
  Landmark,
  BookOpen,
  Building2,
  User,
  CheckCircle2,
  Bell,
  X,
  Calendar,
  Sparkles,
  AlertCircle,
  CheckCheck,
} from 'lucide-react-native';
import { BrandLogo, BrandText } from './BrandLogo';

export type DesktopTabKey = 'Empleo' | 'Público' | 'Cursos' | 'Empresas' | 'Perfil' | 'Insignias';

interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  targetTab: DesktopTabKey;
  tone: 'blue' | 'green' | 'amber';
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Entrevista confirmada · Frontend Inc.',
    description: 'Tu entrevista para Lead Full Stack Engineer es el jueves 16:00 CET (Google Meet con CTO).',
    time: 'Hace 15 min',
    read: false,
    targetTab: 'Perfil',
    tone: 'blue',
  },
  {
    id: 'n2',
    title: 'Nueva consulta de reclutador · NexTech Solutions',
    description: 'Han revisado tus insignias de Arquitectura Cloud y te invitan a proceso prioritario.',
    time: 'Hace 2 horas',
    read: false,
    targetTab: 'Insignias',
    tone: 'green',
  },
  {
    id: 'n3',
    title: 'Convocatoria BOE próxima a cerrar',
    description: 'Quedan menos de 24h para presentar solicitud en Técnico/a de Sistemas TIC (Grupo A2).',
    time: 'Ayer',
    read: true,
    targetTab: 'Público',
    tone: 'amber',
  },
];

interface DesktopTopNavProps {
  activeTab: DesktopTabKey;
  onSelectTab: (tab: DesktopTabKey) => void;
  userName?: string;
  userRole?: string;
  userInitials?: string;
  avatarUrl?: string | null;
}

const NAV_ITEMS: { key: DesktopTabKey; label: string; Icon: React.ComponentType<{ size?: number; color?: string }> }[] = [
  { key: 'Empleo', label: 'Empleo', Icon: Briefcase },
  { key: 'Público', label: 'Público', Icon: Landmark },
  { key: 'Cursos', label: 'Cursos', Icon: BookOpen },
  { key: 'Empresas', label: 'Empresas', Icon: Building2 },
  { key: 'Perfil', label: 'Perfil', Icon: User },
];

export function DesktopTopNav({
  activeTab,
  onSelectTab,
  userName = 'Oscar Mangut Durán',
  userRole = 'Cloud Architect',
  userInitials = 'OM',
  avatarUrl = null,
}: DesktopTopNavProps) {
  const [modalVisible, setModalVisible] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleSelectNotification = (item: NotificationItem) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, read: true } : n))
    );
    setModalVisible(false);
    onSelectTab(item.targetTab);
  };

  const renderNotifIcon = (tone: NotificationItem['tone']) => {
    if (tone === 'green') {
      return (
        <View style={[styles.notifIconBox, { backgroundColor: '#ecfdf5' }]}>
          <Sparkles size={16} color="#059669" />
        </View>
      );
    }
    if (tone === 'amber') {
      return (
        <View style={[styles.notifIconBox, { backgroundColor: '#fffbeb' }]}>
          <AlertCircle size={16} color="#d97706" />
        </View>
      );
    }
    return (
      <View style={[styles.notifIconBox, { backgroundColor: '#eff6ff' }]}>
        <Calendar size={16} color="#2563eb" />
      </View>
    );
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.inner}>
        {/* Left: Brand */}
        <TouchableOpacity
          style={styles.brandRow}
          onPress={() => onSelectTab('Empleo')}
          activeOpacity={0.85}
        >
          <BrandLogo size={34} />
          <BrandText isDark={false} size="sm" />
        </TouchableOpacity>

        {/* Center: Navigation Links */}
        <View style={styles.navLinks}>
          {NAV_ITEMS.map(({ key, label, Icon }) => {
            const isActive = activeTab === key;
            return (
              <TouchableOpacity
                key={key}
                style={[styles.navItem, isActive && styles.navItemActive]}
                onPress={() => onSelectTab(key)}
                activeOpacity={0.75}
              >
                <Icon size={15} color={isActive ? '#2563eb' : '#64748b'} />
                <Text style={[styles.navItemText, isActive && styles.navItemTextActive]}>
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Right: Verified Pill, Bell, User */}
        <View style={styles.rightActions}>
          <TouchableOpacity
            style={[
              styles.verifiedPill,
              activeTab === 'Insignias' && styles.verifiedPillActive,
            ]}
            onPress={() => onSelectTab('Insignias')}
            activeOpacity={0.8}
          >
            <CheckCircle2 size={14} color="#059669" />
            <Text style={styles.verifiedPillText}>Perfil Verificado</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.bellBtn, modalVisible && styles.bellBtnActive]}
            onPress={() => setModalVisible(true)}
            activeOpacity={0.75}
          >
            <Bell size={18} color={modalVisible ? '#2563eb' : '#475569'} />
            {unreadCount > 0 && (
              <View style={styles.bellBadge}>
                <Text style={styles.bellBadgeText}>{unreadCount}</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.userPill}
            onPress={() => onSelectTab('Perfil')}
            activeOpacity={0.8}
          >
            <View style={styles.avatarCircle}>
              {avatarUrl ? (
                <Image source={{ uri: avatarUrl }} style={styles.avatarImage} />
              ) : (
                <Text style={styles.avatarText}>{userInitials}</Text>
              )}
            </View>
            <View>
              <Text style={styles.userName}>{userName}</Text>
              <Text style={styles.userRole}>{userRole}</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Notifications Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
          <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <View style={styles.modalTitleRow}>
                <Bell size={18} color="#2563eb" />
                <Text style={styles.modalTitle}>Notificaciones</Text>
                {unreadCount > 0 && (
                  <View style={styles.modalCountPill}>
                    <Text style={styles.modalCountText}>{unreadCount} nuevas</Text>
                  </View>
                )}
              </View>

              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setModalVisible(false)}
                activeOpacity={0.75}
              >
                <X size={18} color="#64748b" />
              </TouchableOpacity>
            </View>

            {/* Subheader actions */}
            <View style={styles.modalSubBar}>
              <Text style={styles.modalSubText}>Actividad reciente de tu perfil y candidaturas</Text>
              {unreadCount > 0 && (
                <TouchableOpacity
                  style={styles.markAllBtn}
                  onPress={handleMarkAllRead}
                  activeOpacity={0.75}
                >
                  <CheckCheck size={14} color="#2563eb" />
                  <Text style={styles.markAllText}>Marcar todas como leídas</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Notifications List */}
            <ScrollView style={styles.notifScroll} contentContainerStyle={styles.notifList}>
              {notifications.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.notifCard, !item.read && styles.notifCardUnread]}
                  onPress={() => handleSelectNotification(item)}
                  activeOpacity={0.8}
                >
                  {renderNotifIcon(item.tone)}
                  <View style={{ flex: 1 }}>
                    <View style={styles.notifTopRow}>
                      <Text style={[styles.notifTitle, !item.read && styles.notifTitleUnread]}>
                        {item.title}
                      </Text>
                      {!item.read && <View style={styles.unreadDot} />}
                    </View>
                    <Text style={styles.notifDesc}>{item.description}</Text>
                    <Text style={styles.notifTime}>{item.time}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Footer */}
            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.footerCloseBtn}
                onPress={() => setModalVisible(false)}
                activeOpacity={0.85}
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
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    width: '100%',
    zIndex: 20,
  },
  inner: {
    maxWidth: 1280,
    width: '100%',
    alignSelf: 'center',
    height: 68,
    paddingHorizontal: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  navLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  navItemActive: {
    backgroundColor: '#eff6ff',
  },
  navItemText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#475569',
  },
  navItemTextActive: {
    color: '#2563eb',
    fontWeight: '700',
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  verifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 10,
  },
  verifiedPillActive: {
    backgroundColor: '#d1fae5',
    borderColor: '#10b981',
  },
  verifiedPillText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#047857',
  },
  bellBtn: {
    position: 'relative',
    padding: 8,
    borderRadius: 10,
  },
  bellBtnActive: {
    backgroundColor: '#eff6ff',
  },
  bellBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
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
  userPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 24,
    paddingVertical: 5,
    paddingLeft: 6,
    paddingRight: 14,
  },
  avatarCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#0f172a',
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
  userName: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0f172a',
    lineHeight: 15,
  },
  userRole: {
    fontSize: 10.5,
    color: '#64748b',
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
    backgroundColor: '#ffffff',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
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
    borderBottomColor: '#f1f5f9',
  },
  modalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0f172a',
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
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalSubBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingVertical: 11,
    backgroundColor: '#f8fafc',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    flexWrap: 'wrap',
    gap: 8,
  },
  modalSubText: {
    fontSize: 12,
    color: '#64748b',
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
    borderColor: '#f1f5f9',
    backgroundColor: '#ffffff',
  },
  notifCardUnread: {
    backgroundColor: '#f8faff',
    borderColor: '#dbeafe',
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
    color: '#334155',
  },
  notifTitleUnread: {
    color: '#0f172a',
    fontWeight: '800',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2563eb',
  },
  notifDesc: {
    fontSize: 12.5,
    color: '#64748b',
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
    borderTopColor: '#f1f5f9',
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
