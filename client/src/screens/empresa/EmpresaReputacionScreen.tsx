import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Modal,
  Pressable,
  Image,
  Alert,
  Platform,
  useWindowDimensions,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import {
  CheckCircle2,
  MessageSquare,
  LogOut,
  X,
  Pencil,
  Camera,
  MapPin,
  Globe,
  Users,
  Building2,
} from 'lucide-react-native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

interface EmpresaReputacionScreenProps {
  onLogout?: () => void;
}

const INITIAL_REVIEWS = [
  {
    id: 'r1',
    author: 'Candidato Verificado · Senior Backend',
    rating: '5.0 ★',
    text: '"Proceso transparente desde el minuto uno. Me respondieron en 6 horas y tras la entrevista técnica me enviaron un feedback muy detallado."',
    reply: '',
  },
  {
    id: 'r2',
    author: 'Candidato Verificado · DevOps Engineer',
    rating: '4.8 ★',
    text: '"Banda salarial exacta a la publicada y entrevista muy respetuosa con el equipo técnico."',
    reply: '',
  },
];

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result || ''));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export default function EmpresaReputacionScreen({ onLogout }: EmpresaReputacionScreenProps) {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  const { colors, isDark } = useTheme();
  const { companyProfile, updateCompanyProfile } = useAuth();

  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [replyTargetId, setReplyTargetId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  // Edit Company Profile Modal
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editNombre, setEditNombre] = useState(companyProfile.nombre);
  const [editSector, setEditSector] = useState(companyProfile.sector);
  const [editTamano, setEditTamano] = useState(companyProfile.tamano);
  const [editUbicacion, setEditUbicacion] = useState(companyProfile.ubicacion);
  const [editWeb, setEditWeb] = useState(companyProfile.web);
  const [editDescripcion, setEditDescripcion] = useState(companyProfile.descripcion);
  const [editLogoUrl, setEditLogoUrl] = useState<string | null>(companyProfile.logoUrl);

  const initials = (companyProfile.nombre || 'NT')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  const openEditModal = () => {
    setEditNombre(companyProfile.nombre);
    setEditSector(companyProfile.sector);
    setEditTamano(companyProfile.tamano);
    setEditUbicacion(companyProfile.ubicacion);
    setEditWeb(companyProfile.web);
    setEditDescripcion(companyProfile.descripcion);
    setEditLogoUrl(companyProfile.logoUrl);
    setEditModalVisible(true);
  };

  const handlePickLogo = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'image/*',
        copyToCacheDirectory: true,
      });
      if (result.canceled || !result.assets || result.assets.length === 0) return;
      const asset = result.assets[0];
      if (Platform.OS === 'web') {
        const resp = await fetch(asset.uri);
        const blob = await resp.blob();
        const dataUrl = await blobToDataUrl(blob);
        setEditLogoUrl(dataUrl);
      } else {
        setEditLogoUrl(asset.uri);
      }
    } catch {
      Alert.alert('Error', 'No se pudo seleccionar la imagen del logo.');
    }
  };

  const handleSaveCompanyProfile = () => {
    if (!editNombre.trim()) {
      Alert.alert('Campo obligatorio', 'El nombre de la empresa no puede estar vacío.');
      return;
    }
    updateCompanyProfile({
      nombre: editNombre.trim(),
      sector: editSector.trim(),
      tamano: editTamano.trim(),
      ubicacion: editUbicacion.trim(),
      web: editWeb.trim(),
      descripcion: editDescripcion.trim(),
      logoUrl: editLogoUrl,
    });
    setEditModalVisible(false);
  };

  const handleSaveReply = () => {
    if (!replyText.trim() || !replyTargetId) return;
    setReviews((prev) =>
      prev.map((r) => (r.id === replyTargetId ? { ...r, reply: replyText.trim() } : r))
    );
    setReplyText('');
    setReplyTargetId(null);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.pageContainer}>
        {/* Header */}
        <View style={[styles.headerRow, isDesktop && styles.headerRowDesktop]}>
          <View style={{ flex: 1 }}>
            <View style={styles.eyebrow}>
              <Text style={styles.eyebrowText}>ACREDITACIÓN ANTIGHOSTING & MARCA EMPLEADORA</Text>
            </View>
            <Text style={[styles.pageTitle, { color: colors.text }]}>
              Reputación y Sello de {companyProfile.nombre}
            </Text>
            <Text style={[styles.pageSub, { color: colors.textMuted }]}>
              Tus métricas auditadas en tiempo real y reseñas verificadas de candidatos que completaron entrevistas.
            </Text>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity
              style={[
                styles.editCompanyBtn,
                isDark && {
                  backgroundColor: 'rgba(59, 130, 246, 0.16)',
                  borderColor: 'rgba(96, 165, 250, 0.35)',
                },
              ]}
              onPress={openEditModal}
              activeOpacity={0.85}
            >
              <Pencil size={14} color={isDark ? '#60a5fa' : '#2563eb'} />
              <Text style={[styles.editCompanyBtnText, isDark && { color: '#60a5fa' }]}>
                Editar perfil de empresa
              </Text>
            </TouchableOpacity>

            {onLogout && (
              <TouchableOpacity
                style={[
                  styles.logoutBtn,
                  isDark && {
                    backgroundColor: 'rgba(225, 29, 72, 0.14)',
                    borderColor: 'rgba(244, 63, 94, 0.35)',
                  },
                ]}
                onPress={onLogout}
              >
                <LogOut size={14} color={isDark ? '#fb7185' : '#e11d48'} />
                <Text style={[styles.logoutText, isDark && { color: '#fb7185' }]}>Cerrar sesión</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Company Identity Summary Card */}
        <View
          style={[
            styles.companySummaryCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.companyLogoBox}>
            {companyProfile.logoUrl ? (
              <Image source={{ uri: companyProfile.logoUrl }} style={styles.companyLogoImg} />
            ) : (
              <Text style={styles.companyLogoText}>{initials}</Text>
            )}
          </View>
          <View style={{ flex: 1 }}>
            <View style={styles.companyTitleRow}>
              <Text style={[styles.companySummaryName, { color: colors.text }]}>
                {companyProfile.nombre}
              </Text>
              <CheckCircle2 size={16} color="#2563eb" />
            </View>
            <View style={styles.companyMetaRow}>
              <View style={styles.metaChip}>
                <Building2 size={12} color={colors.textMuted} />
                <Text style={[styles.metaChipText, { color: colors.textSecondary }]}>
                  {companyProfile.sector}
                </Text>
              </View>
              <View style={styles.metaChip}>
                <Users size={12} color={colors.textMuted} />
                <Text style={[styles.metaChipText, { color: colors.textSecondary }]}>
                  {companyProfile.tamano}
                </Text>
              </View>
              <View style={styles.metaChip}>
                <MapPin size={12} color={colors.textMuted} />
                <Text style={[styles.metaChipText, { color: colors.textSecondary }]}>
                  {companyProfile.ubicacion}
                </Text>
              </View>
              {!!companyProfile.web && (
                <View style={styles.metaChip}>
                  <Globe size={12} color="#2563eb" />
                  <Text style={[styles.metaChipText, { color: '#2563eb', fontWeight: '600' }]}>
                    {companyProfile.web}
                  </Text>
                </View>
              )}
            </View>
            <Text style={[styles.companyDesc, { color: colors.textSecondary }]}>
              {companyProfile.descripcion}
            </Text>
          </View>
        </View>

        {/* Dark Hero */}
        <View style={[styles.darkHero, isDesktop && styles.darkHeroDesktop]}>
          <View style={{ flex: 1 }}>
            <View style={styles.heroEyebrowRow}>
              <Text style={styles.heroEyebrow}>AUDITORÍA ACTIVA · NIVEL ORO</Text>
              <View style={styles.emeraldPill}>
                <CheckCircle2 size={11} color="#34d399" />
                <Text style={styles.emeraldPillText}>0% Ghosting Certificado</Text>
              </View>
            </View>
            <Text style={styles.heroTitle}>Insignias Oficiales Obtenidas (5 / 5)</Text>
            <Text style={styles.heroSub}>
              Tus candidaturas de los últimos 90 días han recibido respuesta en una media de{' '}
              <Text style={styles.heroBold}>14 horas</Text> y el <Text style={styles.heroBold}>98%</Text>{' '}
              recibió feedback técnico constructivo.
            </Text>

            <View style={styles.heroBadgesRow}>
              <View style={styles.amberBadge}>
                <Text style={styles.amberBadgeText}>⚡ Respuesta Rápida (&lt;24h)</Text>
              </View>
              <View style={styles.greenBadge}>
                <Text style={styles.greenBadgeText}>✓ 0% Ghosting Garantizado</Text>
              </View>
              <View style={styles.blueBadge}>
                <Text style={styles.blueBadgeText}>💬 Feedback Constructivo</Text>
              </View>
              <View style={styles.amberBadge}>
                <Text style={styles.amberBadgeText}>★ Entrevistas Top (4.8★)</Text>
              </View>
            </View>
          </View>

          <View style={styles.ratingGlassBox}>
            <Text style={styles.ratingGlassVal}>4.8 ★</Text>
            <Text style={styles.ratingGlassLbl}>26 valoraciones verificadas</Text>
          </View>
        </View>

        {/* 2-Column Content */}
        <View style={[styles.twoCol, isDesktop && styles.twoColDesktop]}>
          {/* Left: Audit Metrics */}
          <View
            style={[
              styles.card,
              isDesktop && { flex: 1 },
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              Métricas de Auditoría (Últimos 90 días)
            </Text>

            <View style={styles.metricRow}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.metricName, { color: colors.text }]}>
                  Tasa de respuesta a candidaturas
                </Text>
                <Text style={[styles.metricSub, { color: colors.textMuted }]}>
                  128 de 128 candidatos respondidos
                </Text>
              </View>
              <View style={styles.greenBadge}>
                <Text style={styles.greenBadgeText}>100%</Text>
              </View>
            </View>

            <View style={[styles.metricRow, { borderTopWidth: 1, borderTopColor: colors.borderLight }]}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.metricName, { color: colors.text }]}>
                  Feedback técnico tras entrevista
                </Text>
                <Text style={[styles.metricSub, { color: colors.textMuted }]}>
                  Reportes enviados en menos de 48h
                </Text>
              </View>
              <View style={styles.blueBadge}>
                <Text style={styles.blueBadgeText}>98%</Text>
              </View>
            </View>

            <View style={[styles.metricRow, { borderTopWidth: 1, borderTopColor: colors.borderLight }]}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.metricName, { color: colors.text }]}>
                  Transparencia salarial confirmada
                </Text>
                <Text style={[styles.metricSub, { color: colors.textMuted }]}>
                  Verificado por candidatos contratados
                </Text>
              </View>
              <View style={styles.greenBadge}>
                <Text style={styles.greenBadgeText}>100%</Text>
              </View>
            </View>
          </View>

          {/* Right: Candidate Reviews */}
          <View
            style={[
              styles.card,
              isDesktop && { flex: 1 },
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View style={styles.reviewsHead}>
              <Text style={[styles.cardTitle, { color: colors.text, marginBottom: 0 }]}>
                Últimas Opiniones de Candidatos
              </Text>
              <View style={styles.blueBadge}>
                <Text style={styles.blueBadgeText}>26 reseñas</Text>
              </View>
            </View>

            {reviews.map((rev, idx) => (
              <View
                key={rev.id}
                style={[
                  styles.reviewItem,
                  idx > 0 && { borderTopWidth: 1, borderTopColor: colors.borderLight },
                ]}
              >
                <View style={styles.reviewTop}>
                  <Text style={[styles.reviewAuthor, { color: colors.text }]}>{rev.author}</Text>
                  <View style={styles.amberBadge}>
                    <Text style={styles.amberBadgeText}>{rev.rating}</Text>
                  </View>
                </View>
                <Text style={[styles.reviewText, { color: colors.textSecondary }]}>{rev.text}</Text>

                {rev.reply ? (
                  <View
                    style={[
                      styles.replyBox,
                      { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
                    ]}
                  >
                    <Text style={[styles.replyAuthor, { color: '#2563eb' }]}>
                      Respuesta de {companyProfile.nombre}:
                    </Text>
                    <Text style={[styles.replyBody, { color: colors.textSecondary }]}>{rev.reply}</Text>
                  </View>
                ) : (
                  <TouchableOpacity
                    style={[styles.replyBtn, { backgroundColor: colors.pillBg }]}
                    onPress={() => setReplyTargetId(rev.id)}
                  >
                    <MessageSquare size={12} color={colors.textSecondary} />
                    <Text style={[styles.replyBtnText, { color: colors.textSecondary }]}>
                      Responder como empresa
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Edit Company Profile Modal */}
      <Modal
        visible={editModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setEditModalVisible(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setEditModalVisible(false)}>
          <Pressable
            style={[styles.editModalCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={[styles.editModalHeader, { borderBottomColor: colors.borderLight }]}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Editar perfil de empresa</Text>
              <TouchableOpacity
                style={[styles.closeBtn, { backgroundColor: colors.surfaceAlt }]}
                onPress={() => setEditModalVisible(false)}
              >
                <X size={18} color={colors.textMuted} />
              </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.editModalBody}>
              {/* Logo picker */}
              <View
                style={[
                  styles.logoPickerRow,
                  { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
                ]}
              >
                <TouchableOpacity style={styles.logoTouch} onPress={handlePickLogo}>
                  <View style={styles.companyLogoBox}>
                    {editLogoUrl ? (
                      <Image source={{ uri: editLogoUrl }} style={styles.companyLogoImg} />
                    ) : (
                      <Text style={styles.companyLogoText}>{initials}</Text>
                    )}
                  </View>
                  <View style={styles.cameraBadge}>
                    <Camera size={11} color="#ffffff" />
                  </View>
                </TouchableOpacity>

                <View style={{ flex: 1 }}>
                  <Text style={[styles.logoPickerTitle, { color: colors.text }]}>Logo corporativo</Text>
                  <Text style={[styles.logoPickerSub, { color: colors.textMuted }]}>
                    Visible en ofertas, directorio y barra superior.
                  </Text>
                  <View style={styles.logoActions}>
                    <TouchableOpacity onPress={handlePickLogo}>
                      <Text style={styles.changeLogoText}>
                        {editLogoUrl ? 'Cambiar logo' : 'Subir logo'}
                      </Text>
                    </TouchableOpacity>
                    {editLogoUrl && (
                      <TouchableOpacity onPress={() => setEditLogoUrl(null)}>
                        <Text style={styles.removeLogoText}>Quitar</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>NOMBRE DE LA EMPRESA</Text>
                <TextInput
                  style={[
                    styles.fieldInput,
                    { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text },
                  ]}
                  value={editNombre}
                  onChangeText={setEditNombre}
                  placeholder="Ej. NexTech Solutions"
                  placeholderTextColor="#94a3b8"
                />
              </View>

              <View style={styles.rowTwoCols}>
                <View style={[styles.fieldGroup, { flex: 1 }]}>
                  <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>SECTOR</Text>
                  <TextInput
                    style={[
                      styles.fieldInput,
                      { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text },
                    ]}
                    value={editSector}
                    onChangeText={setEditSector}
                    placeholder="Ej. Cloud & DevOps"
                    placeholderTextColor="#94a3b8"
                  />
                </View>
                <View style={[styles.fieldGroup, { flex: 1 }]}>
                  <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>TAMAÑO</Text>
                  <TextInput
                    style={[
                      styles.fieldInput,
                      { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text },
                    ]}
                    value={editTamano}
                    onChangeText={setEditTamano}
                    placeholder="Ej. 250–500 empleados"
                    placeholderTextColor="#94a3b8"
                  />
                </View>
              </View>

              <View style={styles.rowTwoCols}>
                <View style={[styles.fieldGroup, { flex: 1 }]}>
                  <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>UBICACIÓN / MODALIDAD</Text>
                  <TextInput
                    style={[
                      styles.fieldInput,
                      { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text },
                    ]}
                    value={editUbicacion}
                    onChangeText={setEditUbicacion}
                    placeholder="Ej. Madrid · 100% Remoto"
                    placeholderTextColor="#94a3b8"
                  />
                </View>
                <View style={[styles.fieldGroup, { flex: 1 }]}>
                  <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>SITIO WEB</Text>
                  <TextInput
                    style={[
                      styles.fieldInput,
                      { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text },
                    ]}
                    value={editWeb}
                    onChangeText={setEditWeb}
                    placeholder="empresa.com"
                    placeholderTextColor="#94a3b8"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
                  DESCRIPCIÓN Y CULTURA DE EMPRESA
                </Text>
                <TextInput
                  style={[
                    styles.fieldTextarea,
                    { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text },
                  ]}
                  multiline
                  numberOfLines={4}
                  value={editDescripcion}
                  onChangeText={setEditDescripcion}
                  placeholder="Describe vuestra cultura, beneficios y trato a candidatos..."
                  placeholderTextColor="#94a3b8"
                />
              </View>
            </ScrollView>

            <View style={[styles.editModalFooter, { borderTopColor: colors.borderLight }]}>
              <TouchableOpacity
                style={[styles.outlineBtn, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}
                onPress={() => setEditModalVisible(false)}
              >
                <Text style={[styles.outlineBtnText, { color: colors.textSecondary }]}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.primaryBtn} onPress={handleSaveCompanyProfile}>
                <Text style={styles.primaryBtnText}>Guardar cambios</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Reply Modal */}
      <Modal
        visible={!!replyTargetId}
        transparent
        animationType="fade"
        onRequestClose={() => setReplyTargetId(null)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setReplyTargetId(null)}>
          <Pressable
            style={[styles.modalCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Responder opinión</Text>
              <TouchableOpacity onPress={() => setReplyTargetId(null)}>
                <X size={18} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
            <TextInput
              style={[
                styles.modalInput,
                { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text },
              ]}
              multiline
              numberOfLines={4}
              placeholder="Escribe la respuesta pública de tu empresa..."
              placeholderTextColor="#94a3b8"
              value={replyText}
              onChangeText={setReplyText}
            />
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.outlineBtn, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}
                onPress={() => setReplyTargetId(null)}
              >
                <Text style={[styles.outlineBtnText, { color: colors.textSecondary }]}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.primaryBtn} onPress={handleSaveReply}>
                <Text style={styles.primaryBtnText}>Publicar respuesta</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingVertical: 26, paddingHorizontal: 20, paddingBottom: 56 },
  pageContainer: { maxWidth: 1220, width: '100%', alignSelf: 'center' },
  headerRow: { gap: 14, marginBottom: 18 },
  headerRowDesktop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: {
    alignSelf: 'flex-start',
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#dbeafe',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 10,
  },
  eyebrowText: { fontSize: 10.5, fontWeight: '800', color: '#2563eb', letterSpacing: 0.5 },
  pageTitle: { fontSize: 25, fontWeight: '800', marginBottom: 4 },
  pageSub: { fontSize: 13.5 },
  headerActions: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  editCompanyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
  },
  editCompanyBtnText: { fontSize: 12.5, fontWeight: '700', color: '#2563eb' },
  outlineBtn: { borderWidth: 1, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10 },
  outlineBtnText: { fontSize: 12.5, fontWeight: '700' },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#fff1f2',
    borderWidth: 1,
    borderColor: '#fecdd3',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  logoutText: { fontSize: 12.5, fontWeight: '700', color: '#e11d48' },
  companySummaryCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    marginBottom: 20,
  },
  companyLogoBox: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  companyLogoImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  companyLogoText: { color: '#ffffff', fontSize: 19, fontWeight: '800' },
  companyTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 6 },
  companySummaryName: { fontSize: 18, fontWeight: '800' },
  companyMetaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 8 },
  metaChip: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  metaChipText: { fontSize: 12.5 },
  companyDesc: { fontSize: 13, lineHeight: 19 },
  darkHero: {
    backgroundColor: '#0b1121',
    borderRadius: 16,
    padding: 24,
    gap: 20,
    marginBottom: 22,
  },
  darkHeroDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 28,
  },
  heroEyebrowRow: { flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 8 },
  heroEyebrow: { fontSize: 10.5, fontWeight: '800', color: '#94a3b8', letterSpacing: 0.7 },
  emeraldPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(16, 185, 129, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.35)',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 20,
  },
  emeraldPillText: { fontSize: 11, fontWeight: '700', color: '#34d399' },
  heroTitle: { fontSize: 21, fontWeight: '800', color: '#ffffff', marginBottom: 6 },
  heroSub: { fontSize: 13, color: '#cbd5e1', lineHeight: 19, maxWidth: 620 },
  heroBold: { color: '#ffffff', fontWeight: '700' },
  heroBadgesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  ratingGlassBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    borderRadius: 14,
    paddingVertical: 20,
    paddingHorizontal: 26,
    alignItems: 'center',
    minWidth: 165,
  },
  ratingGlassVal: { fontSize: 28, fontWeight: '800', color: '#34d399' },
  ratingGlassLbl: { fontSize: 11.5, color: '#cbd5e1', marginTop: 4 },
  twoCol: { gap: 18 },
  twoColDesktop: { flexDirection: 'row', alignItems: 'flex-start', gap: 20 },
  card: { borderRadius: 16, borderWidth: 1, padding: 20 },
  cardTitle: { fontSize: 16, fontWeight: '800', marginBottom: 14 },
  metricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 14,
  },
  metricName: { fontSize: 13.5, fontWeight: '700' },
  metricSub: { fontSize: 11.5, marginTop: 2 },
  reviewsHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  reviewItem: { paddingVertical: 14 },
  reviewTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  reviewAuthor: { fontSize: 13.5, fontWeight: '800', flex: 1 },
  reviewText: { fontSize: 12.5, lineHeight: 19, marginTop: 6 },
  replyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 10,
  },
  replyBtnText: { fontSize: 11.5, fontWeight: '700' },
  replyBox: { borderWidth: 1, borderRadius: 10, padding: 10, marginTop: 10 },
  replyAuthor: { fontSize: 11.5, fontWeight: '800', marginBottom: 3 },
  replyBody: { fontSize: 12, lineHeight: 17 },
  blueBadge: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 7,
  },
  blueBadgeText: { fontSize: 11, fontWeight: '700', color: '#2563eb' },
  greenBadge: {
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 7,
  },
  greenBadgeText: { fontSize: 11, fontWeight: '700', color: '#047857' },
  amberBadge: {
    backgroundColor: '#fffbeb',
    borderWidth: 1,
    borderColor: '#fde68a',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 7,
  },
  amberBadgeText: { fontSize: 11, fontWeight: '700', color: '#b45309' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: { borderRadius: 16, borderWidth: 1, padding: 22, width: '100%', maxWidth: 460 },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  modalTitle: { fontSize: 17, fontWeight: '800' },
  modalInput: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    minHeight: 96,
    textAlignVertical: 'top',
    fontSize: 13.5,
    marginBottom: 16,
  },
  modalActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10 },
  editModalCard: {
    borderRadius: 18,
    borderWidth: 1,
    width: '100%',
    maxWidth: 540,
    maxHeight: '90%',
    overflow: 'hidden',
  },
  editModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingVertical: 18,
    borderBottomWidth: 1,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editModalBody: { padding: 22, gap: 14 },
  logoPickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
  },
  logoTouch: { position: 'relative' },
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
  logoPickerTitle: { fontSize: 13.5, fontWeight: '700' },
  logoPickerSub: { fontSize: 11.5, marginTop: 2 },
  logoActions: { flexDirection: 'row', gap: 12, marginTop: 6 },
  changeLogoText: { fontSize: 11.5, fontWeight: '700', color: '#2563eb' },
  removeLogoText: { fontSize: 11.5, fontWeight: '600', color: '#94a3b8' },
  rowTwoCols: { flexDirection: 'row', gap: 12 },
  fieldGroup: { gap: 6 },
  fieldLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 0.4 },
  fieldInput: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 42,
    fontSize: 13.5,
  },
  fieldTextarea: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    minHeight: 88,
    textAlignVertical: 'top',
    fontSize: 13.5,
  },
  editModalFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    paddingHorizontal: 22,
    paddingVertical: 16,
    borderTopWidth: 1,
  },
  primaryBtn: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  primaryBtnText: { color: '#ffffff', fontSize: 13, fontWeight: '700' },
});
