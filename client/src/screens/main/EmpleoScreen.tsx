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
  Switch,
  useWindowDimensions,
} from 'react-native';
import {
  Search,
  MapPin,
  Clock,
  CheckCircle2,
  Bookmark,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Filter,
  Check,
  Laptop,
  Banknote,
} from 'lucide-react-native';
import { api } from '../../services/api';
import { useTheme } from '../../context/ThemeContext';
import { JobListing } from '../../types/database.types';

const MOCK_JOBS: JobListing[] = [
  {
    id: '1',
    title: 'Senior Full Stack Engineer',
    company: 'DevPulse Tech',
    location: '100% Remoto',
    salary: '48K – 60K €',
    salary_min: 48000,
    modality: '100% Remoto',
    jornada: 'Completa',
    posted_at: 'Hace 2 horas',
    logo_color: '#2563eb',
    logo_initial: 'D',
    tags: ['React', 'Node.js', 'TypeScript', 'AWS'],
    verified: true,
    badge: 'Verificada',
    fast_apply: true,
  },
  {
    id: '2',
    title: 'Product Designer UI/UX',
    company: 'FinNova Bank',
    location: 'Híbrido Madrid',
    salary: '42K – 52K €',
    salary_min: 42000,
    modality: 'Híbrido',
    jornada: 'Completa',
    posted_at: 'Hace 5 horas',
    logo_color: '#10b981',
    logo_initial: 'F',
    tags: ['Figma', 'Design Systems', 'Mobile Apps'],
    verified: false,
    badge: 'Destacada',
    fast_apply: false,
  },
  {
    id: '3',
    title: 'Data Analyst / BI Specialist',
    company: 'Logistics Hub',
    location: 'Presencial Valencia',
    salary: '35K – 40K €',
    salary_min: 35000,
    modality: 'Presencial',
    jornada: 'Completa',
    posted_at: 'Ayer',
    logo_color: '#4f46e5',
    logo_initial: 'L',
    tags: ['Python', 'SQL', 'PowerBI'],
    verified: false,
    badge: null,
    fast_apply: false,
  },
  {
    id: '4',
    title: 'Growth Marketing Lead',
    company: 'SaaS Scale',
    location: '100% Remoto',
    salary: '40K – 50K €',
    salary_min: 40000,
    modality: '100% Remoto',
    jornada: 'Completa',
    posted_at: 'Hace 1 día',
    logo_color: '#d97706',
    logo_initial: 'S',
    tags: ['B2B SaaS', 'Paid Media', 'HubSpot'],
    verified: true,
    badge: 'Verificada',
    fast_apply: true,
  },
];

const MODALITIES = ['Cualquiera', '100% Remoto', 'Híbrido', 'Presencial'];
const SALARY_RANGES = [
  { label: 'Cualquier salario', min: 0 },
  { label: '> 30.000€', min: 30000 },
  { label: '> 40.000€', min: 40000 },
  { label: '> 50.000€', min: 50000 },
  { label: '> 60.000€', min: 60000 },
];
const JORNADAS = ['Cualquiera', 'Completa', 'Parcial'];

function getLogoPalette(initial: string) {
  switch (initial) {
    case 'D':
      return { bg: '#dbeafe', text: '#2563eb' };
    case 'F':
      return { bg: '#d1fae5', text: '#059669' };
    case 'L':
      return { bg: '#e0e7ff', text: '#4338ca' };
    default:
      return { bg: '#fef3c7', text: '#d97706' };
  }
}

export default function EmpleoScreen({ navigation }: any) {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  const { colors, isDark } = useTheme();

  const [jobs, setJobs] = useState<JobListing[]>(MOCK_JOBS);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [modality, setModality] = useState('Cualquiera');
  const [minSalary, setMinSalary] = useState(0);
  const [jornada, setJornada] = useState('Cualquiera');
  const [onlyVerified, setOnlyVerified] = useState(false);
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const data = await api.getJobs();
      if (data && data.length > 0) {
        setJobs(data);
      }
    } catch (e) {
      console.warn('Fallback a datos de demostración:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      !search ||
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));

    const matchesModality = modality === 'Cualquiera' || job.modality === modality;
    const matchesSalary = !minSalary || (job.salary_min || 0) >= minSalary;
    const matchesJornada = jornada === 'Cualquiera' || job.jornada === jornada;
    const matchesVerified = !onlyVerified || Boolean(job.verified);

    return matchesSearch && matchesModality && matchesSalary && matchesJornada && matchesVerified;
  });

  const renderJobCard = (item: JobListing) => {
    const palette = getLogoPalette(item.logo_initial);
    const isSaved = !!savedIds[item.id];
    const isDestacada = item.badge === 'Destacada';

    return (
      <View key={item.id} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.cardTopRow}>
          <View style={[styles.logoBox, { backgroundColor: palette.bg }]}>
            <Text style={[styles.logoText, { color: palette.text }]}>{item.logo_initial}</Text>
          </View>

          <View style={styles.cardTitleBlock}>
            <View style={styles.companyRow}>
              <Text style={[styles.companyText, { color: colors.textSecondary }]}>{item.company}</Text>
              {item.badge && (
                <View
                  style={[
                    styles.statusBadge,
                    isDestacada ? styles.destacadaBadge : styles.verifiedBadge,
                  ]}
                >
                  {!isDestacada && <CheckCircle2 size={11} color="#2563eb" />}
                  <Text
                    style={[
                      styles.statusBadgeText,
                      isDestacada ? styles.destacadaBadgeText : styles.verifiedBadgeText,
                    ]}
                  >
                    {item.badge}
                  </Text>
                </View>
              )}
            </View>
            <Text style={[styles.jobTitle, { color: colors.text }]}>{item.title}</Text>
          </View>

          <TouchableOpacity
            style={styles.bookmarkBtn}
            onPress={() => toggleSave(item.id)}
            activeOpacity={0.7}
          >
            <Bookmark
              size={18}
              color={isSaved ? '#2563eb' : '#94a3b8'}
              fill={isSaved ? '#2563eb' : 'transparent'}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.metaRow}>
          <View style={styles.salaryBadge}>
            <Banknote size={13} color="#047857" />
            <Text style={styles.salaryText}>{item.salary}</Text>
          </View>
          <View style={styles.metaItem}>
            <MapPin size={13} color="#94a3b8" />
            <Text style={styles.metaText}>{item.location}</Text>
          </View>
          <View style={styles.metaItem}>
            <Laptop size={13} color="#94a3b8" />
            <Text style={styles.metaText}>{item.modality}</Text>
          </View>
          <Text style={styles.metaDot}>·</Text>
          <Text style={styles.metaText}>{item.jornada}</Text>
        </View>

        <View style={styles.tagsRow}>
          {item.tags.map((tag, idx) => (
            <View key={idx} style={[styles.tagPill, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
              <Text style={[styles.tagText, { color: colors.textSecondary }]}>{tag}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.cardFooter, { borderTopColor: colors.borderLight }]}>
          <View style={styles.postedRow}>
            <Clock size={13} color="#94a3b8" />
            <Text style={styles.postedText}>Publicado {item.posted_at}</Text>
          </View>

          <TouchableOpacity
            style={
              item.fast_apply
                ? styles.applyBtnPrimary
                : [styles.applyBtnSecondary, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]
            }
            onPress={() =>
              Alert.alert('Postulación Enviada', `Tu candidatura para ${item.title} en ${item.company} ha sido registrada.`)
            }
            activeOpacity={0.85}
          >
            <Text
              style={
                item.fast_apply
                  ? styles.applyBtnPrimaryText
                  : [styles.applyBtnSecondaryText, { color: colors.text }]
              }
            >
              {item.fast_apply ? 'Inscripción Directa' : 'Ver Candidatura'}
            </Text>
            <ArrowUpRight size={14} color={item.fast_apply ? '#ffffff' : colors.text} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderFiltersSidebar = () => (
    <View style={[styles.sidebar, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.sidebarHeader}>
        <Filter size={15} color="#2563eb" />
        <Text style={[styles.sidebarHeaderTitle, { color: colors.text }]}>FILTROS DE BÚSQUEDA</Text>
      </View>

      {/* Buscar */}
      <View style={styles.filterSection}>
        <Text style={[styles.filterLabel, { color: colors.textMuted }]}>BUSCAR</Text>
        <View style={[styles.sidebarSearchBox, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
          <Search size={15} color="#94a3b8" />
          <TextInput
            style={[styles.sidebarSearchInput, { color: colors.text }]}
            placeholder="Puesto, tecnología, empresa..."
            placeholderTextColor="#94a3b8"
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      {/* Modalidad */}
      <View style={styles.filterSection}>
        <Text style={[styles.filterLabel, { color: colors.textMuted }]}>MODALIDAD DE TRABAJO</Text>
        <View style={styles.modalityGrid}>
          {MODALITIES.map((item) => {
            const active = modality === item;
            return (
              <TouchableOpacity
                key={item}
                style={[
                  styles.modalityBtn,
                  { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
                  active && styles.modalityBtnActive,
                ]}
                onPress={() => setModality(item)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.modalityBtnText,
                    { color: colors.textSecondary },
                    active && styles.modalityBtnTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Rango Salarial */}
      <View style={styles.filterSection}>
        <Text style={[styles.filterLabel, { color: colors.textMuted }]}>RANGO SALARIAL MÍNIMO</Text>
        <View style={styles.salaryList}>
          {SALARY_RANGES.map((range) => {
            const active = minSalary === range.min;
            return (
              <TouchableOpacity
                key={range.label}
                style={[
                  styles.salaryOption,
                  { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
                  active && styles.salaryOptionActive,
                ]}
                onPress={() => setMinSalary(range.min)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.salaryOptionText,
                    { color: colors.textSecondary },
                    active && styles.salaryOptionTextActive,
                  ]}
                >
                  {range.label}
                </Text>
                {active && <Check size={14} color="#059669" />}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Tipo de Jornada */}
      <View style={styles.filterSection}>
        <Text style={[styles.filterLabel, { color: colors.textMuted }]}>TIPO DE JORNADA</Text>
        <View style={styles.jornadaRow}>
          {JORNADAS.map((item) => {
            const active = jornada === item;
            return (
              <TouchableOpacity
                key={item}
                style={[
                  styles.jornadaBtn,
                  { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
                  active && (isDark ? { backgroundColor: '#2563eb', borderColor: '#2563eb' } : styles.jornadaBtnActive),
                ]}
                onPress={() => setJornada(item)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.jornadaBtnText,
                    { color: colors.textSecondary },
                    active && styles.jornadaBtnTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Empresas Verificadas */}
      <View style={[styles.verifiedToggleRow, { borderTopColor: colors.borderLight }]}>
        <View style={{ flex: 1, paddingRight: 8 }}>
          <Text style={[styles.verifiedToggleTitle, { color: colors.text }]}>Empresas Verificadas</Text>
          <Text style={[styles.verifiedToggleSub, { color: colors.textMuted }]}>
            Solo ofertas con validación oficial
          </Text>
        </View>
        <Switch
          value={onlyVerified}
          onValueChange={setOnlyVerified}
          trackColor={{ false: '#cbd5e1', true: '#2563eb' }}
          thumbColor="#ffffff"
        />
      </View>
    </View>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={[styles.pageContainer, isDesktop && styles.desktopGrid]}>
        {/* Left Sidebar on Desktop */}
        {isDesktop && renderFiltersSidebar()}

        {/* Right Main Content */}
        <View style={styles.mainColumn}>
          {/* Mobile Search & Quick Pills */}
          {!isDesktop && (
            <View style={styles.mobileControls}>
              <View style={styles.sidebarSearchBox}>
                <Search size={16} color="#94a3b8" />
                <TextInput
                  style={styles.sidebarSearchInput}
                  placeholder="Puesto, tecnología, empresa..."
                  placeholderTextColor="#94a3b8"
                  value={search}
                  onChangeText={setSearch}
                />
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }}>
                {MODALITIES.map((item) => {
                  const active = modality === item;
                  return (
                    <TouchableOpacity
                      key={item}
                      style={[styles.mobilePill, active && styles.mobilePillActive]}
                      onPress={() => setModality(item)}
                    >
                      <Text style={[styles.mobilePillText, active && styles.mobilePillTextActive]}>
                        {item}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>
          )}

          {/* Dark Hero Banner */}
          <View style={[styles.heroBanner, isDesktop && styles.heroBannerDesktop]}>
            <View style={{ flex: 1 }}>
              <View style={styles.heroEyebrowRow}>
                <Text style={styles.heroEyebrow}>ANÁLISIS DE MERCADO & PERFIL</Text>
                <View style={styles.affinityPill}>
                  <Sparkles size={11} color="#34d399" />
                  <Text style={styles.affinityPillText}>98% Afinidad</Text>
                </View>
              </View>
              <Text style={[styles.heroTitle, isDesktop && styles.heroTitleDesktop]}>
                Tu perfil técnico destaca en el Top 5% de candidatos activos
              </Text>
              <Text style={styles.heroSubtitle}>
                Tus insignias validadas en <Text style={styles.heroHighlight}>Arquitectura Cloud</Text> y{' '}
                <Text style={styles.heroHighlight}>Microservicios</Text> han recibido 14 nuevas consultas directas
                de reclutadores esta semana.
              </Text>
            </View>

            <TouchableOpacity
              style={styles.heroBtn}
              onPress={() => navigation?.navigate('Insignias')}
              activeOpacity={0.85}
            >
              <Text style={styles.heroBtnText}>Ver mis insignias</Text>
              <ArrowRight size={15} color="#ffffff" />
            </TouchableOpacity>
          </View>

          {/* Results Summary Bar */}
          <View style={styles.resultsBar}>
            <Text style={[styles.resultsCount, { color: colors.textSecondary }]}>
              Mostrando <Text style={[styles.resultsCountBold, { color: colors.text }]}>{filteredJobs.length}</Text>{' '}
              ofertas disponibles para tu perfil
            </Text>
            <Text style={[styles.sortText, { color: colors.textMuted }]}>
              Orden: <Text style={[styles.sortTextBold, { color: colors.text }]}>Más relevantes</Text>
            </Text>
          </View>

          {/* Job List */}
          {loading ? (
            <ActivityIndicator size="large" color="#2563eb" style={{ marginTop: 40 }} />
          ) : filteredJobs.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>No se encontraron ofertas con esos filtros.</Text>
            </View>
          ) : (
            <View style={styles.cardsList}>{filteredJobs.map(renderJobCard)}</View>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollContent: {
    paddingVertical: 24,
    paddingHorizontal: 20,
    paddingBottom: 48,
  },
  pageContainer: {
    maxWidth: 1220,
    width: '100%',
    alignSelf: 'center',
  },
  desktopGrid: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 24,
  },
  sidebar: {
    width: 300,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 20,
  },
  sidebarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 18,
  },
  sidebarHeaderTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: 0.4,
  },
  filterSection: {
    marginBottom: 20,
  },
  filterLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#475569',
    letterSpacing: 0.5,
    marginBottom: 9,
  },
  sidebarSearchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 40,
  },
  sidebarSearchInput: {
    flex: 1,
    fontSize: 13,
    color: '#0f172a',
  },
  modalityGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  modalityBtn: {
    width: '48%',
    paddingVertical: 9,
    paddingHorizontal: 10,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    backgroundColor: '#ffffff',
  },
  modalityBtnActive: {
    backgroundColor: '#eff6ff',
    borderColor: '#93c5fd',
  },
  modalityBtnText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#475569',
  },
  modalityBtnTextActive: {
    color: '#2563eb',
    fontWeight: '700',
  },
  salaryList: {
    gap: 7,
  },
  salaryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    backgroundColor: '#ffffff',
  },
  salaryOptionActive: {
    backgroundColor: '#ecfdf5',
    borderColor: '#34d399',
  },
  salaryOptionText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#475569',
  },
  salaryOptionTextActive: {
    color: '#047857',
    fontWeight: '700',
  },
  jornadaRow: {
    flexDirection: 'row',
    gap: 7,
  },
  jornadaBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    backgroundColor: '#ffffff',
    alignItems: 'center',
  },
  jornadaBtnActive: {
    backgroundColor: '#0f172a',
    borderColor: '#0f172a',
  },
  jornadaBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  jornadaBtnTextActive: {
    color: '#ffffff',
    fontWeight: '700',
  },
  verifiedToggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 16,
  },
  verifiedToggleTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
  },
  verifiedToggleSub: {
    fontSize: 11.5,
    color: '#64748b',
    marginTop: 2,
  },
  mainColumn: {
    flex: 1,
  },
  mobileControls: {
    marginBottom: 16,
  },
  mobilePill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginRight: 8,
  },
  mobilePillActive: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  mobilePillText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#475569',
  },
  mobilePillTextActive: {
    color: '#ffffff',
  },
  heroBanner: {
    backgroundColor: '#0b1121',
    borderRadius: 16,
    padding: 22,
    marginBottom: 18,
    gap: 16,
  },
  heroBannerDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 26,
    paddingVertical: 24,
  },
  heroEyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  heroEyebrow: {
    fontSize: 10.5,
    fontWeight: '800',
    color: '#94a3b8',
    letterSpacing: 0.7,
  },
  affinityPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(16, 185, 129, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.35)',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 20,
  },
  affinityPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#34d399',
  },
  heroTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 6,
  },
  heroTitleDesktop: {
    fontSize: 21,
  },
  heroSubtitle: {
    fontSize: 13,
    color: '#cbd5e1',
    lineHeight: 19,
    maxWidth: 560,
  },
  heroHighlight: {
    color: '#ffffff',
    fontWeight: '700',
  },
  heroBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#2563eb',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  heroBtnText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
  },
  resultsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
    flexWrap: 'wrap',
    gap: 8,
  },
  resultsCount: {
    fontSize: 13,
    color: '#475569',
  },
  resultsCountBold: {
    fontWeight: '800',
    color: '#0f172a',
  },
  sortText: {
    fontSize: 12.5,
    color: '#64748b',
  },
  sortTextBold: {
    fontWeight: '700',
    color: '#0f172a',
  },
  cardsList: {
    gap: 14,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    marginBottom: 14,
  },
  logoBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 20,
    fontWeight: '800',
  },
  cardTitleBlock: {
    flex: 1,
  },
  companyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 3,
    flexWrap: 'wrap',
  },
  companyText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#475569',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  verifiedBadge: {
    backgroundColor: '#eff6ff',
  },
  destacadaBadge: {
    backgroundColor: '#ecfdf5',
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  verifiedBadgeText: {
    color: '#2563eb',
  },
  destacadaBadgeText: {
    color: '#059669',
  },
  jobTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0f172a',
  },
  bookmarkBtn: {
    padding: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 14,
  },
  salaryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  salaryText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#047857',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  metaText: {
    fontSize: 12.5,
    color: '#64748b',
    fontWeight: '500',
  },
  metaDot: {
    fontSize: 12.5,
    color: '#cbd5e1',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  tagPill: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 7,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 14,
  },
  postedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  postedText: {
    fontSize: 12.5,
    color: '#94a3b8',
  },
  applyBtnPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#2563eb',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
  },
  applyBtnPrimaryText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
  },
  applyBtnSecondary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
  },
  applyBtnSecondaryText: {
    color: '#0f172a',
    fontSize: 13,
    fontWeight: '700',
  },
  emptyBox: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  emptyText: {
    fontSize: 14,
    color: '#64748b',
  },
});
