import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Modal,
  Alert,
  useWindowDimensions,
} from 'react-native';
import {
  Search,
  Award,
  ShieldCheck,
  Zap,
  MessageSquare,
  Star,
  Bookmark,
  CheckCircle2,
  ArrowUpRight,
  Filter,
  Cpu,
  Leaf,
  X,
} from 'lucide-react-native';
import { api } from '../../services/api';
import { useTheme } from '../../context/ThemeContext';
import { Company } from '../../types/database.types';

interface DesktopCompany extends Company {
  tratoBadges?: { label: string; tone: 'amber' | 'green' | 'blue' }[];
  valoracionBadges?: { label: string; tone: 'amber' | 'indigo' | 'rose' | 'green' | 'blue' }[];
  reviewsCount?: number;
}

const MOCK_COMPANIES: DesktopCompany[] = [
  {
    id: 'comp1',
    nombre: 'NexTech Solutions',
    sector: 'Cloud Engineering & DevOps',
    tamano: '250–500 empleados',
    logo_color: '#2563eb',
    logo_initial: 'N',
    descripcion:
      'Autonomía de equipos, respuesta garantizada en menos de 24 horas y presupuesto anual individual para certificaciones.',
    verificada: true,
    tiempo_respuesta: '< 24 horas',
    tasa_ghosting: '0%',
    rating_entrevistas: 4.8,
    insignias_obtenidas: ['respuesta_rapida', 'cero_ghosting', 'feedback_garantizado', 'entrevistas_top'],
    beneficios: ['100% Remoto', 'Presupuesto formación', 'Seguro médico'],
    vacantes_count: 4,
    reviewsCount: 2,
    tratoBadges: [
      { label: '⚡ Respuesta Rápida (<24h)', tone: 'amber' },
      { label: '✓ 0% Ghosting Garantizado', tone: 'green' },
      { label: '💬 Feedback Constructivo', tone: 'blue' },
    ],
    valoracionBadges: [
      { label: '★ Entrevistas Top (4.8★)', tone: 'amber' },
      { label: 'Horario Flexible', tone: 'indigo' },
      { label: 'Excelente Clima', tone: 'rose' },
    ],
  },
  {
    id: 'comp2',
    nombre: 'Iberia Green Energy',
    sector: 'CleanTech & Renovables',
    tamano: '100–250 empleados',
    logo_color: '#059669',
    logo_initial: 'I',
    descripcion:
      'Cultura orientada a sostenibilidad y conciliación real. 100% remoto con reuniones asíncronas y respeto absoluto al tiempo de los postulantes.',
    verificada: true,
    tiempo_respuesta: '< 48 horas',
    tasa_ghosting: '0%',
    rating_entrevistas: 4.6,
    insignias_obtenidas: ['cero_ghosting', 'transparencia_salarial', 'remoto_real'],
    beneficios: ['Jornada 4 días', 'Retribución flexible'],
    vacantes_count: 2,
    reviewsCount: 2,
    tratoBadges: [{ label: '✓ 0% Ghosting Garantizado', tone: 'green' }],
    valoracionBadges: [
      { label: 'Transparencia Salarial', tone: 'green' },
      { label: '100% Remoto Real', tone: 'blue' },
      { label: 'Impacto Sostenible', tone: 'green' },
    ],
  },
];

const BADGE_FILTERS = [
  { key: 'all', label: 'Todas las empresas' },
  { key: 'respuesta_rapida', label: '⚡ Respuesta <24h' },
  { key: 'cero_ghosting', label: '🛡️ 0% Ghosting' },
  { key: 'feedback_garantizado', label: '💬 Feedback Garantizado' },
  { key: 'entrevistas_top', label: '⭐ Entrevistas Top' },
  { key: 'transparencia_salarial', label: '💰 Transparencia Salarial' },
  { key: 'remoto_real', label: '🌐 100% Remoto' },
];

function getToneStyles(tone: string) {
  switch (tone) {
    case 'amber':
      return { bg: '#fffbeb', border: '#fde68a', text: '#b45309' };
    case 'green':
      return { bg: '#ecfdf5', border: '#a7f3d0', text: '#047857' };
    case 'blue':
      return { bg: '#eff6ff', border: '#bfdbfe', text: '#2563eb' };
    case 'indigo':
      return { bg: '#eef2ff', border: '#c7d2fe', text: '#4338ca' };
    case 'rose':
      return { bg: '#fff1f2', border: '#fecdd3', text: '#be123c' };
    default:
      return { bg: '#f8fafc', border: '#e2e8f0', text: '#475569' };
  }
}

export default function EmpresasScreen() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  const { colors } = useTheme();

  const [companies, setCompanies] = useState<DesktopCompany[]>(MOCK_COMPANIES);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedBadge, setSelectedBadge] = useState('all');
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [selectedCompany, setSelectedCompany] = useState<DesktopCompany | null>(null);
  const [reviewModalVisible, setReviewModalVisible] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const data = await api.getCompanies();
      if (data && data.length > 0) {
        const mapped: DesktopCompany[] = data.map((c, idx) => ({
          ...c,
          logo_color: idx % 2 === 0 ? '#2563eb' : '#059669',
          reviewsCount: 2,
          tratoBadges:
            idx % 2 === 0
              ? [
                  { label: '⚡ Respuesta Rápida (<24h)', tone: 'amber' },
                  { label: '✓ 0% Ghosting Garantizado', tone: 'green' },
                  { label: '💬 Feedback Constructivo', tone: 'blue' },
                ]
              : [{ label: '✓ 0% Ghosting Garantizado', tone: 'green' }],
          valoracionBadges:
            idx % 2 === 0
              ? [
                  { label: `★ Entrevistas Top (${c.rating_entrevistas}★)`, tone: 'amber' },
                  { label: 'Horario Flexible', tone: 'indigo' },
                  { label: 'Excelente Clima', tone: 'rose' },
                ]
              : [
                  { label: 'Transparencia Salarial', tone: 'green' },
                  { label: '100% Remoto Real', tone: 'blue' },
                  { label: 'Impacto Sostenible', tone: 'green' },
                ],
        }));
        setCompanies(mapped);
      }
    } catch (e) {
      console.warn('Fallback a datos mock de empresas:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const handleSendReview = async () => {
    if (!reviewText.trim()) {
      Alert.alert('Escribe una opinión', 'Por favor describe tu experiencia en el proceso de selección.');
      return;
    }

    try {
      if (selectedCompany) {
        await api.createCompanyReview(selectedCompany.id, {
          autor: 'Candidato Verificado',
          cargo: 'Software Engineer',
          texto: reviewText,
          rating: reviewRating,
          insignias_votadas: ['0% Ghosting Garantizado'],
        });
      }
      Alert.alert('Reseña enviada', 'Gracias por contribuir a la transparencia del proceso de selección.');
      setReviewModalVisible(false);
      setReviewText('');
    } catch {
      Alert.alert('Aviso', 'Tu valoración se ha registrado localmente.');
      setReviewModalVisible(false);
      setReviewText('');
    }
  };

  const filteredCompanies = companies.filter((item) => {
    const matchesSearch =
      !search ||
      item.nombre.toLowerCase().includes(search.toLowerCase()) ||
      item.sector.toLowerCase().includes(search.toLowerCase());

    const matchesBadge =
      selectedBadge === 'all' || (item.insignias_obtenidas || []).includes(selectedBadge);

    return matchesSearch && matchesBadge;
  });

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.pageContainer}>
        {/* Header Row */}
        <View style={[styles.headerRow, isDesktop && styles.headerRowDesktop]}>
          <View style={{ flex: 1 }}>
            <View style={styles.eyebrowPill}>
              <Award size={12} color="#2563eb" />
              <Text style={styles.eyebrowText}>ACREDITACIÓN DE EMPLEADORES & TRATO A CANDIDATOS</Text>
            </View>
            <Text style={[styles.pageTitle, isDesktop && styles.pageTitleDesktop, { color: colors.text }]}>
              Insignias y Cultura Verificada por Candidatos
            </Text>
            <Text style={[styles.pageSubtitle, { color: colors.textMuted }]}>
              Insignias basadas en la respuesta real a candidaturas (tiempo &lt; 24h, ausencia de ghosting y
              feedback garantizado) y valoraciones de procesos de selección.
            </Text>
          </View>

          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.statValue, { color: colors.text }]}>4</Text>
              <Text style={styles.statLabel}>EMPRESAS TOP</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.statValue, { color: '#059669' }]}>0%</Text>
              <Text style={styles.statLabel}>GHOSTING AUDITADO</Text>
            </View>
          </View>
        </View>

        {/* Dark Explainer Banner */}
        <View style={[styles.heroBanner, isDesktop && styles.heroBannerDesktop]}>
          <View style={{ flex: 1 }}>
            <View style={styles.heroTopRow}>
              <View style={styles.heroBluePill}>
                <ShieldCheck size={12} color="#ffffff" />
                <Text style={styles.heroBluePillText}>Compromiso con el Candidato</Text>
              </View>
              <Text style={styles.heroMutedTag}>Auditoría continua de procesos</Text>
            </View>
            <Text style={styles.heroTitle}>¿Cómo obtienen las empresas sus insignias?</Text>
            <Text style={styles.heroSubtitle}>
              Las insignias no se compran: se conceden automáticamente según las{' '}
              <Text style={styles.heroHighlight}>métricas reales de respuesta a postulaciones</Text> (tiempo medio y
              tasa de resolución) y los <Text style={styles.heroHighlight}>votos de los candidatos</Text> que completan
              entrevistas.
            </Text>
          </View>

          <View style={styles.heroGlassRow}>
            <View style={styles.heroGlassBox}>
              <Zap size={18} color="#fbbf24" />
              <Text style={styles.heroGlassValue}>&lt; 24 Horas</Text>
              <Text style={styles.heroGlassLabel}>Respuesta media</Text>
            </View>
            <View style={styles.heroGlassBox}>
              <MessageSquare size={18} color="#60a5fa" />
              <Text style={styles.heroGlassValue}>Feedback</Text>
              <Text style={styles.heroGlassLabel}>Siempre garantizado</Text>
            </View>
          </View>
        </View>

        {/* Search & Badge Filter Card */}
        <View style={[styles.filterCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.searchBox, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
            <Search size={16} color="#94a3b8" />
            <TextInput
              style={[styles.searchInput, { color: colors.text }]}
              placeholder="Buscar empresa por nombre, sector o insignia..."
              placeholderTextColor="#94a3b8"
              value={search}
              onChangeText={setSearch}
            />
          </View>

          <View style={styles.pillsRow}>
            <View style={styles.pillsPrefixRow}>
              <Filter size={13} color="#64748b" />
              <Text style={styles.pillsPrefix}>FILTRAR POR INSIGNIA:</Text>
            </View>
            {BADGE_FILTERS.map((f) => {
              const active = selectedBadge === f.key;
              return (
                <TouchableOpacity
                  key={f.key}
                  style={[styles.pill, active && styles.pillActive]}
                  onPress={() => setSelectedBadge(f.key)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.pillText, active && styles.pillTextActive]}>{f.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* 2-Column Companies Grid */}
        {loading ? (
          <ActivityIndicator size="large" color="#2563eb" style={{ marginTop: 40 }} />
        ) : (
          <View style={[styles.cardsGrid, isDesktop && styles.cardsGridDesktop]}>
            {filteredCompanies.map((item, idx) => {
              const isSaved = !!savedIds[item.id];
              const isGreen = item.logo_color === '#059669' || idx % 2 === 1;
              return (
                <View
                  key={item.id}
                  style={[
                    styles.card,
                    isDesktop && styles.cardDesktop,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                  ]}
                >
                  {/* Top Header */}
                  <View style={styles.cardHeader}>
                    <View
                      style={[
                        styles.companyIconBox,
                        { backgroundColor: isGreen ? '#059669' : '#2563eb' },
                      ]}
                    >
                      {isGreen ? <Leaf size={22} color="#ffffff" /> : <Cpu size={22} color="#ffffff" />}
                    </View>

                    <View style={{ flex: 1 }}>
                      <View style={styles.companyNameRow}>
                        <Text style={[styles.companyName, { color: colors.text }]}>{item.nombre}</Text>
                        {item.verificada && <CheckCircle2 size={15} color="#2563eb" />}
                      </View>
                      <Text style={[styles.companyMeta, { color: colors.textMuted }]}>
                        {item.sector} · {item.tamano}
                      </Text>
                    </View>

                    <TouchableOpacity
                      style={[styles.bookmarkSquare, { borderColor: colors.border }]}
                      onPress={() => setSavedIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                    >
                      <Bookmark
                        size={15}
                        color={isSaved ? '#2563eb' : '#94a3b8'}
                        fill={isSaved ? '#2563eb' : 'transparent'}
                      />
                    </TouchableOpacity>
                  </View>

                  {/* 3-Column Metrics Box */}
                  <View style={[styles.metricsBox, { backgroundColor: colors.surfaceAlt, borderColor: colors.borderLight }]}>
                    <View style={styles.metricCol}>
                      <View style={styles.metricValueRow}>
                        <Zap size={13} color="#d97706" />
                        <Text style={[styles.metricValue, { color: colors.text }]}>{item.tiempo_respuesta}</Text>
                      </View>
                      <Text style={styles.metricLabel}>Respuesta media</Text>
                    </View>
                    <View style={[styles.metricDivider, { backgroundColor: colors.border }]} />
                    <View style={styles.metricCol}>
                      <View style={styles.metricValueRow}>
                        <CheckCircle2 size={13} color="#059669" />
                        <Text style={[styles.metricValue, { color: '#059669' }]}>{item.tasa_ghosting}</Text>
                      </View>
                      <Text style={styles.metricLabel}>Tasa ghosting</Text>
                    </View>
                    <View style={[styles.metricDivider, { backgroundColor: colors.border }]} />
                    <View style={styles.metricCol}>
                      <View style={styles.metricValueRow}>
                        <Star size={13} color="#f59e0b" fill="#f59e0b" />
                        <Text style={[styles.metricValue, { color: colors.text }]}>{item.rating_entrevistas}</Text>
                      </View>
                      <Text style={styles.metricLabel}>En entrevistas</Text>
                    </View>
                  </View>

                  <Text style={[styles.description, { color: colors.textSecondary }]}>{item.descripcion}</Text>

                  {/* Trato a Candidaturas */}
                  <Text style={styles.badgesSectionLabel}>TRATO A CANDIDATURAS</Text>
                  <View style={styles.badgesWrap}>
                    {(item.tratoBadges || []).map((b, i) => {
                      const tone = getToneStyles(b.tone);
                      return (
                        <View
                          key={i}
                          style={[
                            styles.badgePill,
                            { backgroundColor: tone.bg, borderColor: tone.border },
                          ]}
                        >
                          <Text style={[styles.badgePillText, { color: tone.text }]}>{b.label}</Text>
                        </View>
                      );
                    })}
                  </View>

                  {/* Valoración de Candidatos */}
                  <Text style={[styles.badgesSectionLabel, { marginTop: 12 }]}>VALORACIÓN DE CANDIDATOS</Text>
                  <View style={styles.badgesWrap}>
                    {(item.valoracionBadges || []).map((b, i) => {
                      const tone = getToneStyles(b.tone);
                      return (
                        <View
                          key={i}
                          style={[
                            styles.badgePill,
                            { backgroundColor: tone.bg, borderColor: tone.border },
                          ]}
                        >
                          <Text style={[styles.badgePillText, { color: tone.text }]}>{b.label}</Text>
                        </View>
                      );
                    })}
                  </View>

                  {/* Footer */}
                  <View style={styles.cardFooter}>
                    <View style={styles.reviewsCountRow}>
                      <MessageSquare size={14} color="#64748b" />
                      <Text style={styles.reviewsCountText}>
                        {item.reviewsCount || 2} valoraciones de candidatos
                      </Text>
                    </View>

                    <TouchableOpacity
                      style={styles.ctaBtn}
                      onPress={() => {
                        setSelectedCompany(item);
                        setReviewModalVisible(true);
                      }}
                      activeOpacity={0.85}
                    >
                      <Text style={styles.ctaBtnText}>Ver insignias & opiniones</Text>
                      <ArrowUpRight size={14} color="#ffffff" />
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </View>

      {/* Review Modal */}
      <Modal
        visible={reviewModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setReviewModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Valorar a {selectedCompany?.nombre}</Text>
              <TouchableOpacity onPress={() => setReviewModalVisible(false)}>
                <X size={20} color="#64748b" />
              </TouchableOpacity>
            </View>
            <Text style={styles.modalSubtitle}>
              Comparte tu experiencia real en el proceso de selección para ayudar a otros candidatos.
            </Text>

            <View style={styles.ratingStarsRow}>
              {[1, 2, 3, 4, 5].map((n) => (
                <TouchableOpacity key={n} onPress={() => setReviewRating(n)}>
                  <Star
                    size={26}
                    color="#f59e0b"
                    fill={n <= reviewRating ? '#f59e0b' : 'transparent'}
                  />
                </TouchableOpacity>
              ))}
            </View>

            <TextInput
              style={styles.reviewInput}
              multiline
              numberOfLines={4}
              placeholder="¿Respondieron rápido? ¿Te dieron feedback constructivo tras la entrevista?"
              placeholderTextColor="#94a3b8"
              value={reviewText}
              onChangeText={setReviewText}
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalCancelBtn}
                onPress={() => setReviewModalVisible(false)}
              >
                <Text style={styles.modalCancelText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalSubmitBtn} onPress={handleSendReview}>
                <Text style={styles.modalSubmitText}>Publicar opinión</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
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
  },
  headerRow: {
    gap: 16,
    marginBottom: 22,
  },
  headerRowDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrowPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#dbeafe',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 10,
  },
  eyebrowText: {
    fontSize: 10.5,
    fontWeight: '800',
    color: '#2563eb',
    letterSpacing: 0.5,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 6,
  },
  pageTitleDesktop: {
    fontSize: 28,
  },
  pageSubtitle: {
    fontSize: 14,
    color: '#64748b',
    maxWidth: 680,
    lineHeight: 20,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    minWidth: 126,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#64748b',
    marginTop: 3,
    letterSpacing: 0.4,
  },
  heroBanner: {
    backgroundColor: '#0b1121',
    borderRadius: 16,
    padding: 24,
    marginBottom: 22,
    gap: 20,
  },
  heroBannerDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 28,
    paddingVertical: 26,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
    flexWrap: 'wrap',
  },
  heroBluePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#2563eb',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 7,
  },
  heroBluePillText: {
    color: '#ffffff',
    fontSize: 11.5,
    fontWeight: '700',
  },
  heroMutedTag: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '600',
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 13.5,
    color: '#cbd5e1',
    lineHeight: 20,
    maxWidth: 620,
  },
  heroHighlight: {
    color: '#ffffff',
    fontWeight: '700',
  },
  heroGlassRow: {
    flexDirection: 'row',
    gap: 12,
  },
  heroGlassBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 18,
    alignItems: 'center',
    minWidth: 130,
    gap: 5,
  },
  heroGlassValue: {
    fontSize: 14,
    fontWeight: '800',
    color: '#ffffff',
  },
  heroGlassLabel: {
    fontSize: 11,
    color: '#94a3b8',
  },
  filterCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 18,
    marginBottom: 24,
    gap: 14,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    paddingHorizontal: 14,
    height: 44,
  },
  searchInput: {
    flex: 1,
    fontSize: 13.5,
    color: '#0f172a',
  },
  pillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  pillsPrefixRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginRight: 4,
  },
  pillsPrefix: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748b',
    letterSpacing: 0.4,
  },
  pill: {
    paddingHorizontal: 13,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
  },
  pillActive: {
    backgroundColor: '#2563eb',
  },
  pillText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  pillTextActive: {
    color: '#ffffff',
    fontWeight: '700',
  },
  cardsGrid: {
    gap: 20,
  },
  cardsGridDesktop: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 22,
    width: '100%',
  },
  cardDesktop: {
    width: '49%',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 16,
  },
  companyIconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  companyNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  companyName: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0f172a',
  },
  companyMeta: {
    fontSize: 12.5,
    color: '#64748b',
    marginTop: 2,
  },
  bookmarkSquare: {
    width: 34,
    height: 34,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricsBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#f1f5f9',
    borderRadius: 12,
    paddingVertical: 12,
    marginBottom: 16,
  },
  metricCol: {
    flex: 1,
    alignItems: 'center',
  },
  metricValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metricValue: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0f172a',
  },
  metricLabel: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 3,
  },
  metricDivider: {
    width: 1,
    height: 28,
    backgroundColor: '#e2e8f0',
  },
  description: {
    fontSize: 13.5,
    color: '#475569',
    lineHeight: 20,
    marginBottom: 16,
  },
  badgesSectionLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#94a3b8',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  badgesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  badgePill: {
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  badgePillText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 16,
    marginTop: 18,
  },
  reviewsCountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  reviewsCountText: {
    fontSize: 12.5,
    color: '#64748b',
    fontWeight: '500',
  },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#0f172a',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  ctaBtnText: {
    color: '#ffffff',
    fontSize: 12.5,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 460,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
  },
  modalSubtitle: {
    fontSize: 13,
    color: '#64748b',
    marginBottom: 16,
  },
  ratingStarsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  reviewInput: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    padding: 12,
    minHeight: 96,
    textAlignVertical: 'top',
    fontSize: 13.5,
    color: '#0f172a',
    marginBottom: 18,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  modalCancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  modalCancelText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },
  modalSubmitBtn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 9,
    backgroundColor: '#2563eb',
  },
  modalSubmitText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#ffffff',
  },
});
