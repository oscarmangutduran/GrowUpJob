import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  Pressable,
  useWindowDimensions,
} from 'react-native';
import {
  MapPin,
  FileText,
  Upload,
  Eye,
  Download,
  CheckCircle2,
  Zap,
  Plus,
  ChevronRight,
  Code2,
  Globe,
  Video,
  LogOut,
  Camera,
  Pencil,
  X,
  Mail,
} from 'lucide-react-native';
import { LinkedinIcon } from '../../components/common/LinkedinIcon';
import { api } from '../../services/api';
import { signOut } from '../../services/auth';
import { uploadUserCV } from '../../services/cvStorage';
import { pickAndUploadUserAvatar } from '../../services/avatarStorage';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Profile } from '../../types/database.types';

const MOCK_PROFILE: Profile = {
  id: 'demo-user-id',
  email: 'oscar.mangut@growupjob.com',
  name: 'Oscar',
  last_name: 'Mangut Durán',
  headline: 'Full Stack Engineer & Cloud Architect',
  location: 'Madrid, España · Remoto global',
  anos_experiencia: '8+ años',
  disponible_remoto: true,
  preseleccionada_activa: true,
  visibilidad_directa: 'Alta (+34%)',
  match_global: 94,
  ofertas_hoy: 14,
  cv_title: 'CV_Oscar_Mangut_2026.pdf',
  cv_size: '1.2 MB',
  role: 'candidato',
};

const APPLICATIONS_BY_TAB = {
  revision: [
    {
      id: 'app1',
      title: 'Lead Full Stack Engineer',
      company: 'Frontend Inc. · Híbrido',
      badge: 'Entrevista',
      badgeTone: 'blue' as const,
      notes: 'Jueves 16:00 – 17:15 CET (Google Meet con CTO)',
      cta: 'Ver sala de entrevista',
    },
    {
      id: 'app2',
      title: 'Senior React Developer',
      company: 'DevPulsar Tech · Remoto Internacional',
      badge: 'Finalista',
      badgeTone: 'green' as const,
      notes: 'Resultado de prueba técnica: 89/100 (Top 3)',
      cta: 'Ver feedback técnico',
    },
  ],
  enviadas: [
    {
      id: 'app3',
      title: 'Staff Cloud Architect',
      company: 'NexTech Solutions · 100% Remoto',
      badge: 'Enviada',
      badgeTone: 'blue' as const,
      notes: 'Postulación enviada hace 1 día · Respuesta garantizada <24h',
      cta: 'Ver estado',
    },
  ],
  entrevistas: [
    {
      id: 'app4',
      title: 'Lead Full Stack Engineer',
      company: 'Frontend Inc. · Híbrido',
      badge: 'Entrevista',
      badgeTone: 'blue' as const,
      notes: 'Jueves 16:00 – 17:15 CET (Google Meet con CTO)',
      cta: 'Ver sala de entrevista',
    },
  ],
};

const EXPERIENCES = [
  {
    id: 'exp1',
    title: 'Staff Cloud & Infrastructure Engineer',
    company: 'DICE Systems & Telecom',
    period: '2022 – Actualidad · 3 años',
    current: true,
    desc: 'Liderazgo técnico del equipo de arquitectura en la nube. Migración a microservicios distribuidos en AWS con reducción del 42% en latencia y 99.99% de SLA.',
    tags: ['AWS', 'Kubernetes', 'Terraform', 'Golang'],
  },
  {
    id: 'exp2',
    title: 'Senior Full Stack Developer',
    company: 'Fintech Solutions Madrid',
    period: '2019 – 2022 · 3 años',
    current: false,
    desc: 'Desarrollo de pasarela de pagos compatible con la directiva PSD2 bancaria europea. Arquitectura de frontend escalable en React, TypeScript y Node.js.',
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
];

export default function PerfilScreen({ onLogout }: { onLogout?: () => void }) {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  const { avatarUrl, setAvatarUrl, userProfile, updateUserProfile } = useAuth();
  const { colors, isDark } = useTheme();

  const [profile, setProfile] = useState<Profile>({
    ...MOCK_PROFILE,
    name: userProfile.name,
    last_name: userProfile.last_name,
    email: userProfile.email,
    headline: userProfile.headline,
  });
  const [uploading, setUploading] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [activeAppTab, setActiveAppTab] = useState<'revision' | 'enviadas' | 'entrevistas'>('revision');

  // Edit profile modal state
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [editName, setEditName] = useState(userProfile.name);
  const [editLastName, setEditLastName] = useState(userProfile.last_name);
  const [editEmail, setEditEmail] = useState(userProfile.email);
  const [editHeadline, setEditHeadline] = useState(userProfile.headline);

  const fetchProfile = async () => {
    try {
      const data = await api.getProfile();
      if (data) {
        setProfile(data);
        updateUserProfile({
          name: data.name || userProfile.name,
          last_name: data.last_name || '',
          email: data.email || userProfile.email,
          headline: data.headline || userProfile.headline,
        });
        if (data.avatar_url) {
          setAvatarUrl(data.avatar_url);
        }
      }
    } catch (e) {
      console.warn('Fallback a perfil demo:', e);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const openEditModal = () => {
    setEditName(profile.name || '');
    setEditLastName(profile.last_name || '');
    setEditEmail(profile.email || '');
    setEditHeadline(profile.headline || '');
    setEditModalVisible(true);
  };

  const handleSaveProfile = async () => {
    const trimmedName = editName.trim();
    const trimmedLastName = editLastName.trim();
    const trimmedEmail = editEmail.trim();
    const trimmedHeadline = editHeadline.trim();

    if (!trimmedName || !trimmedEmail) {
      Alert.alert('Campos obligatorios', 'Por favor completa al menos tu nombre y correo electrónico.');
      return;
    }

    try {
      setSavingProfile(true);
      const updates = {
        name: trimmedName,
        last_name: trimmedLastName,
        email: trimmedEmail,
        headline: trimmedHeadline,
        avatar_url: avatarUrl || profile.avatar_url || null,
      };

      setProfile((prev) => ({ ...prev, ...updates }));
      updateUserProfile({
        name: trimmedName,
        last_name: trimmedLastName,
        email: trimmedEmail,
        headline: trimmedHeadline,
      });

      try {
        await api.updateProfile(updates);
      } catch (err) {
        console.warn('Perfil actualizado localmente (sesión demo):', err);
      }

      setEditModalVisible(false);
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePickAvatar = async () => {
    try {
      setUploadingAvatar(true);
      const res = await pickAndUploadUserAvatar();
      if (res?.avatar_url) {
        setAvatarUrl(res.avatar_url);
        setProfile((prev) => ({ ...prev, avatar_url: res.avatar_url }));
      }
    } catch (err: any) {
      Alert.alert('Error', err.message || 'No se pudo cargar la foto de perfil.');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleUploadCV = async () => {
    try {
      setUploading(true);
      const res = await uploadUserCV(profile.id);
      if (res) {
        setProfile((prev) => ({
          ...prev,
          cv_title: res.name,
          cv_size: res.size,
        }));
        Alert.alert('CV Actualizado', 'Tu currículum ha sido subido y re-indexado para los filtros ATS.');
      }
    } catch (err: any) {
      Alert.alert('Error', err.message || 'No se pudo subir el archivo.');
    } finally {
      setUploading(false);
    }
  };

  const handleLogout = async () => {
    await signOut();
    if (onLogout) onLogout();
  };

  const fullName = `${profile.name || ''} ${profile.last_name || ''}`.trim() || 'Oscar Mangut Durán';
  const initials = fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  const currentApps = APPLICATIONS_BY_TAB[activeAppTab];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={[styles.pageContainer, isDesktop && styles.desktopGrid]}>
        {/* LEFT COLUMN */}
        <View style={isDesktop ? styles.leftColumn : styles.fullColumn}>
          {/* 1. Profile Summary Card */}
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.profileTopRow}>
              <TouchableOpacity
                style={styles.avatarTouchable}
                onPress={handlePickAvatar}
                disabled={uploadingAvatar}
                activeOpacity={0.8}
              >
                <View style={styles.avatarBox}>
                  {uploadingAvatar ? (
                    <ActivityIndicator size="small" color="#ffffff" />
                  ) : avatarUrl || profile.avatar_url ? (
                    <Image
                      source={{ uri: (avatarUrl || profile.avatar_url) as string }}
                      style={styles.avatarImage}
                    />
                  ) : (
                    <Text style={styles.avatarText}>{initials}</Text>
                  )}
                </View>
                <View style={styles.cameraBadge}>
                  <Camera size={11} color="#ffffff" />
                </View>
              </TouchableOpacity>
              <View style={{ flex: 1 }}>
                <View style={styles.nameRow}>
                  <Text style={[styles.nameText, { color: colors.text }]}>{fullName}</Text>
                  <CheckCircle2 size={15} color="#2563eb" />
                </View>
                <Text style={[styles.headlineText, { color: colors.textSecondary }]}>{profile.headline}</Text>
                <View style={styles.locationRow}>
                  <Mail size={12} color="#94a3b8" />
                  <Text style={styles.locationText}>{profile.email}</Text>
                </View>
                <View style={styles.locationRow}>
                  <MapPin size={12} color="#94a3b8" />
                  <Text style={styles.locationText}>{profile.location}</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity
              style={[
                styles.editProfileBtn,
                isDark && { backgroundColor: 'rgba(59, 130, 246, 0.16)', borderColor: 'rgba(96, 165, 250, 0.35)' },
              ]}
              onPress={openEditModal}
              activeOpacity={0.85}
            >
              <Pencil size={14} color={isDark ? '#60a5fa' : '#2563eb'} />
              <Text style={[styles.editProfileBtnText, isDark && { color: '#60a5fa' }]}>Editar perfil</Text>
            </TouchableOpacity>

            <View style={styles.statusPillsRow}>
              <View style={[styles.greenPill, isDark && { backgroundColor: 'rgba(16, 185, 129, 0.15)', borderColor: 'rgba(52, 211, 153, 0.3)' }]}>
                <View style={styles.greenDot} />
                <Text style={[styles.greenPillText, isDark && { color: '#34d399' }]}>En búsqueda activa</Text>
              </View>
              <View style={[styles.bluePill, isDark && { backgroundColor: 'rgba(59, 130, 246, 0.15)', borderColor: 'rgba(96, 165, 250, 0.3)' }]}>
                <Zap size={11} color={isDark ? '#60a5fa' : '#2563eb'} />
                <Text style={[styles.bluePillText, isDark && { color: '#60a5fa' }]}>
                  Visibilidad: {profile.visibilidad_directa || 'Alta (+34%)'}
                </Text>
              </View>
            </View>

            <View style={styles.statsRow}>
              <View style={[styles.statBox, { backgroundColor: colors.surfaceAlt, borderColor: colors.borderLight }]}>
                <Text style={[styles.statVal, { color: colors.text }]}>{profile.anos_experiencia || '8+ años'}</Text>
                <Text style={[styles.statLbl, { color: colors.textMuted }]}>Experiencia</Text>
              </View>
              <View style={[styles.statBox, { backgroundColor: colors.surfaceAlt, borderColor: colors.borderLight }]}>
                <Text style={[styles.statVal, { color: colors.text }]}>{profile.match_global || 94}%</Text>
                <Text style={[styles.statLbl, { color: colors.textMuted }]}>Match medio</Text>
              </View>
              <View style={[styles.statBox, { backgroundColor: colors.surfaceAlt, borderColor: colors.borderLight }]}>
                <Text style={[styles.statVal, { color: colors.text }]}>{profile.ofertas_hoy || 14}</Text>
                <Text style={[styles.statLbl, { color: colors.textMuted }]}>Consultas hoy</Text>
              </View>
            </View>
          </View>

          {/* 2. Curriculum Vitae Card */}
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.cardHeaderRow}>
              <Text style={[styles.sectionLabel, { color: colors.text }]}>CURRICULUM VITAE</Text>
              <View style={[styles.atsBadge, isDark && { backgroundColor: 'rgba(59, 130, 246, 0.15)', borderColor: 'rgba(96, 165, 250, 0.3)' }]}>
                <Text style={[styles.atsBadgeText, isDark && { color: '#60a5fa' }]}>Indexado ATS</Text>
              </View>
            </View>

            <View style={[styles.cvFileBox, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
              <View style={styles.pdfIconBox}>
                <FileText size={18} color="#e11d48" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.cvTitle, { color: colors.text }]} numberOfLines={1}>
                  {profile.cv_title || 'CV_Oscar_Mangut_2026.pdf'}
                </Text>
                <Text style={[styles.cvMeta, { color: colors.textMuted }]}>
                  {profile.cv_size || '1.2 MB'} · Actualizado hace 3 días
                </Text>
              </View>
              <TouchableOpacity onPress={() => Alert.alert('Descarga', 'Descargando copia del CV...')}>
                <Download size={16} color="#94a3b8" />
              </TouchableOpacity>
            </View>

            <View style={styles.cvButtonsRow}>
              <TouchableOpacity
                style={[styles.cvBtnSecondary, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}
                onPress={handleUploadCV}
                disabled={uploading}
                activeOpacity={0.8}
              >
                {uploading ? (
                  <ActivityIndicator size="small" color={colors.text} />
                ) : (
                  <>
                    <Upload size={14} color={colors.text} />
                    <Text style={[styles.cvBtnSecondaryText, { color: colors.text }]}>Actualizar</Text>
                  </>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cvBtnPrimary}
                onPress={() => Alert.alert('Previsualización', `Mostrando ${profile.cv_title}`)}
                activeOpacity={0.85}
              >
                <Eye size={14} color="#ffffff" />
                <Text style={styles.cvBtnPrimaryText}>Previsualizar</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 3. Redes & Portfolio Card */}
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.cardHeaderRow}>
              <Text style={[styles.sectionLabel, { color: colors.text }]}>REDES & PORTFOLIO</Text>
              <TouchableOpacity style={[styles.plusBtn, { backgroundColor: colors.pillBg }]}>
                <Plus size={14} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={styles.linksList}>
              <TouchableOpacity style={styles.linkRow}>
                <Code2 size={15} color={colors.textSecondary} />
                <Text style={[styles.linkText, { color: colors.text }]}>github.com/oscarmangut-dev</Text>
                <ChevronRight size={14} color={colors.textMuted} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.linkRow}>
                <LinkedinIcon size={15} color={colors.textSecondary} />
                <Text style={[styles.linkText, { color: colors.text }]}>linkedin.com/in/oscar-mangut</Text>
                <ChevronRight size={14} color={colors.textMuted} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.linkRow}>
                <Globe size={15} color={colors.textSecondary} />
                <Text style={[styles.linkText, { color: colors.text }]}>oscarmangut.engineering</Text>
                <ChevronRight size={14} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
          </View>

          {/* 4. Idiomas Acreditados Card */}
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.cardHeaderRow}>
              <Text style={[styles.sectionLabel, { color: colors.text }]}>IDIOMAS ACREDITADOS</Text>
              <TouchableOpacity style={[styles.plusBtn, { backgroundColor: colors.pillBg }]}>
                <Plus size={14} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={styles.langList}>
              <View style={styles.langRow}>
                <View style={[styles.langCodeBox, { backgroundColor: colors.pillBg }]}>
                  <Text style={[styles.langCodeText, { color: colors.text }]}>ES</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.langName, { color: colors.text }]}>Español</Text>
                  <Text style={[styles.langLevel, { color: colors.textSecondary }]}>
                    Nativo / Competencia profesional bilingüe
                  </Text>
                </View>
              </View>
              <View style={styles.langRow}>
                <View style={[styles.langCodeBox, { backgroundColor: colors.pillBg }]}>
                  <Text style={[styles.langCodeText, { color: colors.text }]}>EN</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.langName, { color: colors.text }]}>Inglés</Text>
                  <Text style={[styles.langLevel, { color: colors.textSecondary }]}>
                    C1 Advanced · Certificado oficial
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Logout button */}
          <TouchableOpacity
            style={[
              styles.logoutBtn,
              isDark && { backgroundColor: 'rgba(225, 29, 72, 0.14)', borderColor: 'rgba(244, 63, 94, 0.35)' },
            ]}
            onPress={handleLogout}
            activeOpacity={0.8}
          >
            <LogOut size={15} color={isDark ? '#fb7185' : '#e11d48'} />
            <Text style={[styles.logoutText, isDark && { color: '#fb7185' }]}>Cerrar sesión</Text>
          </TouchableOpacity>
        </View>

        {/* RIGHT COLUMN */}
        <View style={styles.rightColumn}>
          {/* 1. Mis Candidaturas Activas */}
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.appsHeaderRow}>
              <View>
                <Text style={[styles.cardBigTitle, { color: colors.text }]}>Mis Candidaturas Activas</Text>
                <Text style={[styles.cardSubTitle, { color: colors.textMuted }]}>
                  Seguimiento en tiempo real conectado a base de datos
                </Text>
              </View>
              <View style={[styles.activasPill, isDark && { backgroundColor: 'rgba(59, 130, 246, 0.15)', borderColor: 'rgba(96, 165, 250, 0.3)' }]}>
                <Text style={[styles.activasPillText, isDark && { color: '#60a5fa' }]}>2 activas</Text>
              </View>
            </View>

            {/* Segmented Tabs */}
            <View style={[styles.tabsTrack, { backgroundColor: colors.pillBg }]}>
              <TouchableOpacity
                style={[styles.tabBtn, activeAppTab === 'revision' && { backgroundColor: colors.surface }]}
                onPress={() => setActiveAppTab('revision')}
              >
                <Text
                  style={[
                    styles.tabText,
                    { color: colors.textMuted },
                    activeAppTab === 'revision' && { color: colors.text, fontWeight: '700' },
                  ]}
                >
                  En revisión (2)
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.tabBtn, activeAppTab === 'enviadas' && { backgroundColor: colors.surface }]}
                onPress={() => setActiveAppTab('enviadas')}
              >
                <Text
                  style={[
                    styles.tabText,
                    { color: colors.textMuted },
                    activeAppTab === 'enviadas' && { color: colors.text, fontWeight: '700' },
                  ]}
                >
                  Enviadas (1)
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.tabBtn, activeAppTab === 'entrevistas' && { backgroundColor: colors.surface }]}
                onPress={() => setActiveAppTab('entrevistas')}
              >
                <Text
                  style={[
                    styles.tabText,
                    { color: colors.textMuted },
                    activeAppTab === 'entrevistas' && { color: colors.text, fontWeight: '700' },
                  ]}
                >
                  Entrevistas (1)
                </Text>
              </TouchableOpacity>
            </View>

            {/* Applications list */}
            <View style={styles.appsList}>
              {currentApps.map((app, index) => (
                <View
                  key={app.id}
                  style={[
                    styles.appItem,
                    index > 0 && [styles.appItemBorder, { borderTopColor: colors.borderLight }],
                  ]}
                >
                  <View style={styles.appTitleRow}>
                    <Text style={[styles.appTitle, { color: colors.text }]}>{app.title}</Text>
                    <View
                      style={[
                        styles.appBadge,
                        app.badgeTone === 'green' ? styles.appBadgeGreen : styles.appBadgeBlue,
                      ]}
                    >
                      <Text
                        style={[
                          styles.appBadgeText,
                          app.badgeTone === 'green'
                            ? styles.appBadgeTextGreen
                            : styles.appBadgeTextBlue,
                        ]}
                      >
                        {app.badge}
                      </Text>
                    </View>
                  </View>
                  <Text style={[styles.appCompany, { color: colors.textMuted }]}>{app.company}</Text>

                  <View style={styles.appNoteRow}>
                    <Video size={13} color={isDark ? '#60a5fa' : '#2563eb'} />
                    <Text style={[styles.appNoteText, { color: colors.textSecondary }]}>{app.notes}</Text>
                  </View>

                  <TouchableOpacity
                    style={[
                      styles.appActionBtn,
                      app.badgeTone === 'green'
                        ? styles.appActionBtnGreen
                        : styles.appActionBtnBlue,
                    ]}
                    onPress={() => Alert.alert(app.cta, `Abriendo detalles de ${app.title}`)}
                  >
                    <Text
                      style={[
                        styles.appActionBtnText,
                        app.badgeTone === 'green'
                          ? styles.appActionBtnTextGreen
                          : styles.appActionBtnTextBlue,
                      ]}
                    >
                      {app.cta}
                    </Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>

          {/* 2. Experiencia Laboral */}
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.cardHeaderRow}>
              <Text style={[styles.sectionLabel, { color: colors.text }]}>EXPERIENCIA LABORAL</Text>
              <TouchableOpacity style={[styles.plusBtn, { backgroundColor: colors.pillBg }]}>
                <Plus size={14} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={styles.expList}>
              {EXPERIENCES.map((exp, index) => (
                <View
                  key={exp.id}
                  style={[
                    styles.expItem,
                    index > 0 && [styles.expItemBorder, { borderTopColor: colors.borderLight }],
                  ]}
                >
                  <View style={styles.expHeaderRow}>
                    <Text style={[styles.expTitle, { color: colors.text }]}>{exp.title}</Text>
                    {exp.current && (
                      <View style={styles.currentBadge}>
                        <Text style={styles.currentBadgeText}>Puesto Actual</Text>
                      </View>
                    )}
                  </View>
                  <Text style={[styles.expCompany, { color: colors.textSecondary }]}>{exp.company}</Text>
                  <Text style={[styles.expPeriod, { color: colors.textMuted }]}>{exp.period}</Text>
                  <Text style={[styles.expDesc, { color: colors.textSecondary }]}>{exp.desc}</Text>

                  <View style={styles.expTagsRow}>
                    {exp.tags.map((tag) => (
                      <View
                        key={tag}
                        style={[styles.expTag, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}
                      >
                        <Text style={[styles.expTagText, { color: colors.text }]}>{tag}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
      </View>

      {/* Edit Profile Modal */}
      <Modal
        visible={editModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setEditModalVisible(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setEditModalVisible(false)}>
          <Pressable
            style={[styles.modalCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={[styles.modalHeader, { borderBottomColor: colors.borderLight }]}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Editar perfil</Text>
              <TouchableOpacity
                style={[styles.modalCloseBtn, { backgroundColor: colors.surfaceAlt }]}
                onPress={() => setEditModalVisible(false)}
              >
                <X size={18} color={colors.textMuted} />
              </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.modalBody}>
              {/* Photo picker inside modal */}
              <View style={[styles.modalPhotoRow, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
                <TouchableOpacity
                  style={styles.avatarTouchable}
                  onPress={handlePickAvatar}
                  disabled={uploadingAvatar}
                >
                  <View style={styles.avatarBox}>
                    {uploadingAvatar ? (
                      <ActivityIndicator size="small" color="#ffffff" />
                    ) : avatarUrl || profile.avatar_url ? (
                      <Image
                        source={{ uri: (avatarUrl || profile.avatar_url) as string }}
                        style={styles.avatarImage}
                      />
                    ) : (
                      <Text style={styles.avatarText}>{initials}</Text>
                    )}
                  </View>
                  <View style={styles.cameraBadge}>
                    <Camera size={11} color="#ffffff" />
                  </View>
                </TouchableOpacity>

                <View style={{ flex: 1 }}>
                  <Text style={[styles.modalPhotoTitle, { color: colors.text }]}>Foto de perfil</Text>
                  <Text style={[styles.modalPhotoSub, { color: colors.textMuted }]}>
                    JPG, PNG o WebP. Visible para reclutadores.
                  </Text>
                  <View style={styles.photoActionsRow}>
                    <TouchableOpacity onPress={handlePickAvatar} disabled={uploadingAvatar}>
                      <Text style={styles.changePhotoText}>
                        {avatarUrl || profile.avatar_url ? 'Cambiar foto' : 'Subir foto'}
                      </Text>
                    </TouchableOpacity>
                    {(avatarUrl || profile.avatar_url) && (
                      <TouchableOpacity
                        onPress={() => {
                          setAvatarUrl(null);
                          setProfile((prev) => ({ ...prev, avatar_url: null }));
                        }}
                      >
                        <Text style={styles.removePhotoText}>Quitar</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              </View>

              {/* Name & Last Name */}
              <View style={styles.modalRowTwoCols}>
                <View style={styles.fieldGroup}>
                  <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>NOMBRE</Text>
                  <TextInput
                    style={[styles.fieldInput, { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text }]}
                    value={editName}
                    onChangeText={setEditName}
                    placeholder="Ej. Oscar"
                    placeholderTextColor="#94a3b8"
                  />
                </View>
                <View style={styles.fieldGroup}>
                  <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>APELLIDOS</Text>
                  <TextInput
                    style={[styles.fieldInput, { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text }]}
                    value={editLastName}
                    onChangeText={setEditLastName}
                    placeholder="Ej. Mangut Durán"
                    placeholderTextColor="#94a3b8"
                  />
                </View>
              </View>

              {/* Email */}
              <View style={styles.fieldGroup}>
                <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>EMAIL</Text>
                <TextInput
                  style={[styles.fieldInput, { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text }]}
                  value={editEmail}
                  onChangeText={setEditEmail}
                  placeholder="ejemplo@correo.com"
                  placeholderTextColor="#94a3b8"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              {/* Perfil profesional */}
              <View style={styles.fieldGroup}>
                <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>PERFIL PROFESIONAL</Text>
                <TextInput
                  style={[styles.fieldInput, { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text }]}
                  value={editHeadline}
                  onChangeText={setEditHeadline}
                  placeholder="Ej. Full Stack Engineer & Cloud Architect"
                  placeholderTextColor="#94a3b8"
                />
              </View>
            </ScrollView>

            <View style={[styles.modalFooter, { borderTopColor: colors.borderLight }]}>
              <TouchableOpacity
                style={[styles.modalCancelBtn, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}
                onPress={() => setEditModalVisible(false)}
              >
                <Text style={[styles.modalCancelText, { color: colors.textSecondary }]}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalSaveBtn}
                onPress={handleSaveProfile}
                disabled={savingProfile}
              >
                {savingProfile ? (
                  <ActivityIndicator size="small" color="#ffffff" />
                ) : (
                  <Text style={styles.modalSaveText}>Guardar cambios</Text>
                )}
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollContent: {
    paddingVertical: 28,
    paddingHorizontal: 24,
    paddingBottom: 56,
  },
  pageContainer: {
    maxWidth: 1200,
    width: '100%',
    alignSelf: 'center',
    gap: 20,
  },
  desktopGrid: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 24,
  },
  leftColumn: {
    width: 350,
    gap: 18,
  },
  fullColumn: {
    width: '100%',
    gap: 18,
  },
  rightColumn: {
    flex: 1,
    gap: 18,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 20,
  },
  profileTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 14,
  },
  avatarTouchable: {
    position: 'relative',
  },
  avatarBox: {
    width: 60,
    height: 60,
    borderRadius: 14,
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
  cameraBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#2563eb',
    borderWidth: 2,
    borderColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 6,
  },
  changePhotoText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#2563eb',
  },
  removePhotoText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#94a3b8',
  },
  editProfileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    borderRadius: 10,
    paddingVertical: 9,
    marginBottom: 14,
  },
  editProfileBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#2563eb',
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
    maxWidth: 500,
    maxHeight: '88%',
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0f172a',
  },
  modalCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBody: {
    padding: 22,
    gap: 16,
  },
  modalPhotoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 14,
  },
  modalPhotoTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0f172a',
  },
  modalPhotoSub: {
    fontSize: 11.5,
    color: '#64748b',
    marginTop: 2,
  },
  modalRowTwoCols: {
    flexDirection: 'row',
    gap: 12,
  },
  fieldGroup: {
    flex: 1,
    gap: 6,
  },
  fieldLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#475569',
    letterSpacing: 0.4,
  },
  fieldInput: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 42,
    fontSize: 13.5,
    color: '#0f172a',
  },
  modalFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    paddingHorizontal: 22,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  modalCancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    backgroundColor: '#ffffff',
  },
  modalCancelText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },
  modalSaveBtn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 9,
    backgroundColor: '#2563eb',
    minWidth: 130,
    alignItems: 'center',
  },
  modalSaveText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#ffffff',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '800',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  nameText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0f172a',
  },
  headlineText: {
    fontSize: 12.5,
    color: '#475569',
    marginTop: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  locationText: {
    fontSize: 11.5,
    color: '#94a3b8',
  },
  statusPillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  greenPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  greenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#059669',
  },
  greenPillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#047857',
  },
  bluePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  bluePillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#2563eb',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#f1f5f9',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  statVal: {
    fontSize: 14.5,
    fontWeight: '800',
    color: '#0f172a',
  },
  statLbl: {
    fontSize: 10.5,
    color: '#64748b',
    marginTop: 2,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: 0.5,
  },
  atsBadge: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#dbeafe',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 6,
  },
  atsBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2563eb',
  },
  cvFileBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  pdfIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#ffe4e6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cvTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
  },
  cvMeta: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 2,
  },
  cvButtonsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  cvBtnSecondary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingVertical: 10,
    backgroundColor: '#ffffff',
  },
  cvBtnSecondaryText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0f172a',
  },
  cvBtnPrimary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 10,
    paddingVertical: 10,
    backgroundColor: '#2563eb',
  },
  cvBtnPrimaryText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#ffffff',
  },
  plusBtn: {
    width: 26,
    height: 26,
    borderRadius: 7,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  linksList: {
    gap: 12,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 4,
  },
  linkText: {
    flex: 1,
    fontSize: 13,
    color: '#334155',
    fontWeight: '500',
  },
  langList: {
    gap: 12,
  },
  langRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  langCodeBox: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  langCodeText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#475569',
  },
  langName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
  },
  langLevel: {
    fontSize: 11.5,
    color: '#64748b',
    marginTop: 1,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#fff1f2',
    borderWidth: 1,
    borderColor: '#fecdd3',
    borderRadius: 12,
    paddingVertical: 11,
  },
  logoutText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#e11d48',
  },
  appsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  cardBigTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0f172a',
  },
  cardSubTitle: {
    fontSize: 12.5,
    color: '#64748b',
    marginTop: 2,
  },
  activasPill: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#dbeafe',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  activasPillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#2563eb',
  },
  tabsTrack: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    borderRadius: 10,
    padding: 4,
    marginBottom: 18,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  tabBtnActive: {
    backgroundColor: '#ffffff',
  },
  tabText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#64748b',
  },
  tabTextActive: {
    color: '#0f172a',
    fontWeight: '700',
  },
  appsList: {
    gap: 16,
  },
  appItem: {
    paddingTop: 2,
  },
  appItemBorder: {
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 16,
  },
  appTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 3,
  },
  appTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f172a',
  },
  appBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  appBadgeBlue: {
    backgroundColor: '#eff6ff',
  },
  appBadgeGreen: {
    backgroundColor: '#ecfdf5',
  },
  appBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  appBadgeTextBlue: {
    color: '#2563eb',
  },
  appBadgeTextGreen: {
    color: '#059669',
  },
  appCompany: {
    fontSize: 12.5,
    color: '#64748b',
    marginBottom: 10,
  },
  appNoteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 12,
  },
  appNoteText: {
    fontSize: 12.5,
    color: '#475569',
  },
  appActionBtn: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 9,
    borderWidth: 1,
  },
  appActionBtnBlue: {
    backgroundColor: '#eff6ff',
    borderColor: '#bfdbfe',
  },
  appActionBtnGreen: {
    backgroundColor: '#ecfdf5',
    borderColor: '#a7f3d0',
  },
  appActionBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
  appActionBtnTextBlue: {
    color: '#2563eb',
  },
  appActionBtnTextGreen: {
    color: '#047857',
  },
  expList: {
    gap: 18,
  },
  expItem: {},
  expItemBorder: {
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 18,
  },
  expHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  expTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: '#0f172a',
  },
  currentBadge: {
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 6,
  },
  currentBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#047857',
  },
  expCompany: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
    marginTop: 2,
  },
  expPeriod: {
    fontSize: 11.5,
    color: '#94a3b8',
    marginTop: 2,
    marginBottom: 10,
  },
  expDesc: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 20,
    marginBottom: 12,
  },
  expTagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  expTag: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 7,
  },
  expTagText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#475569',
  },
});
