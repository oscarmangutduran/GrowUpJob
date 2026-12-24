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
  useWindowDimensions,
} from 'react-native';
import {
  Search,
  Clock,
  Star,
  Bookmark,
  ArrowUpRight,
  Cpu,
  Shield,
  Globe,
  BookOpen,
  Award,
  CheckCircle2,
} from 'lucide-react-native';
import { api } from '../../services/api';
import { useTheme } from '../../context/ThemeContext';
import { Course } from '../../types/database.types';

interface DesktopCourse extends Course {
  ribbonText?: string;
  ribbonTone?: 'green' | 'blue' | 'amber' | 'indigo';
  verifiedLabel?: string;
  ctaLabel?: string;
  matriculaLabel?: string;
  alumnosLabel?: string;
}

const CATEGORIES = [
  { key: 'Tecnología & IA', label: 'Tecnología & IA', count: '18 programas', Icon: Cpu },
  { key: 'Ciberseguridad', label: 'Ciberseguridad', count: '9 programas', Icon: Shield },
  { key: 'Idiomas Profesionales', label: 'Idiomas Profesionales', count: '12 programas', Icon: Globe },
  { key: 'Gestión & Agile', label: 'Gestión & Agile', count: '15 programas', Icon: BookOpen },
];

const MOCK_COURSES: DesktopCourse[] = [
  {
    id: 'c1',
    titulo: 'Certificación Cloud Architect & Kubernetes Essentials',
    entidad: 'Fondos UE',
    duracion: '60h lectivas',
    modalidad: 'Online',
    precio: '100% Gratuito',
    es_gratuito: true,
    categoria: 'Tecnología & IA',
    destacado: true,
    tags: [],
    horas: 60,
    nivel: 'Intermedio',
    fecha_inicio: 'Online flexible',
    link: '#',
    rating: 4.9,
    resenas: 420,
    ribbonText: '100% Subvencionado por Fondos UE',
    ribbonTone: 'green',
    verifiedLabel: 'Insignia Digital Verificada',
    ctaLabel: 'Inscribirme gratis',
    matriculaLabel: '100% Gratuito',
    alumnosLabel: '(420 alumnos titulados)',
  },
  {
    id: 'c2',
    titulo: 'Inglés Profesional C1 para Negocios y Entrevistas Globales',
    entidad: 'Programa Sectorial IT',
    duracion: '45h lectivas',
    modalidad: 'Online',
    precio: 'Gratuito',
    es_gratuito: true,
    categoria: 'Idiomas Profesionales',
    destacado: false,
    tags: [],
    horas: 45,
    nivel: 'Nivel B2-C1',
    fecha_inicio: 'Clases en directo',
    link: '#',
    rating: 4.8,
    resenas: 215,
    ribbonText: 'Programa Sectorial para Profesionales IT',
    ribbonTone: 'blue',
    verifiedLabel: 'Simulacros reales de entrevista',
    ctaLabel: 'Ver temario',
    matriculaLabel: 'Gratuito',
    alumnosLabel: '(215 alumnos titulados)',
  },
  {
    id: 'c3',
    titulo: 'Inteligencia Artificial Generativa & LLMs aplicados a Empresa',
    entidad: 'Cámara de Comercio',
    duracion: '80h lectivas',
    modalidad: 'Online',
    precio: '100% Gratuito',
    es_gratuito: true,
    categoria: 'Tecnología & IA',
    destacado: true,
    tags: ['Prompt Engineering', 'Automatización'],
    horas: 80,
    nivel: 'Avanzado',
    fecha_inicio: 'Online flexible',
    link: '#',
    rating: 4.8,
    resenas: 310,
    ribbonText: 'Diploma Oficial Cámara de Comercio',
    ribbonTone: 'amber',
    ctaLabel: 'Inscribirme gratis',
    matriculaLabel: '100% Gratuito',
    alumnosLabel: '(310 alumnos titulados)',
  },
  {
    id: 'c4',
    titulo: 'Professional Scrum Master (PSM I) & Liderazgo Ágil',
    entidad: 'Scrum.org',
    duracion: '30h intensivas',
    modalidad: 'Online',
    precio: 'Gratuito',
    es_gratuito: true,
    categoria: 'Gestión & Agile',
    destacado: false,
    tags: [],
    horas: 30,
    nivel: 'Todos los niveles',
    fecha_inicio: 'Online + Examen',
    link: '#',
    rating: 4.9,
    resenas: 190,
    ribbonText: 'Acreditación Oficial Internacional Scrum.org',
    ribbonTone: 'indigo',
    verifiedLabel: 'Tasa de examen oficial incluida',
    ctaLabel: 'Ver temario',
    matriculaLabel: 'Gratuito',
    alumnosLabel: '(190 alumnos titulados)',
  },
];

const MODALIDAD_PILLS = ['Todos', '100% Subvencionados', 'Gratuitos', 'Certificaciones Oficiales', 'En Directo'];

function getRibbonPalette(tone?: 'green' | 'blue' | 'amber' | 'indigo') {
  switch (tone) {
    case 'green':
      return { bg: '#ecfdf5', text: '#047857' };
    case 'blue':
      return { bg: '#eff6ff', text: '#2563eb' };
    case 'amber':
      return { bg: '#fffbeb', text: '#b45309' };
    default:
      return { bg: '#eef2ff', text: '#4338ca' };
  }
}

export default function CursosScreen() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  const { colors } = useTheme();

  const [courses, setCourses] = useState<DesktopCourse[]>(MOCK_COURSES);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedPill, setSelectedPill] = useState('Todos');
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const data = await api.getCourses();
      if (data && data.length > 0) {
        const mapped: DesktopCourse[] = data.map((c, idx) => ({
          ...c,
          ribbonText: c.es_gratuito
            ? '100% Subvencionado por Fondos UE'
            : `Certificación Oficial · ${c.entidad}`,
          ribbonTone: idx % 4 === 0 ? 'green' : idx % 4 === 1 ? 'blue' : idx % 4 === 2 ? 'amber' : 'indigo',
          verifiedLabel: c.destacado ? 'Insignia Digital Verificada' : undefined,
          ctaLabel: c.es_gratuito ? 'Inscribirme gratis' : 'Ver temario',
          matriculaLabel: c.es_gratuito ? '100% Gratuito' : c.precio,
          alumnosLabel: `(${c.resenas || 120} alumnos titulados)`,
        }));
        setCourses(mapped);
      }
    } catch (e) {
      console.warn('Fallback a datos mock de cursos:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const filteredCourses = courses.filter((item) => {
    const matchesSearch =
      !search ||
      item.titulo.toLowerCase().includes(search.toLowerCase()) ||
      item.entidad.toLowerCase().includes(search.toLowerCase()) ||
      item.categoria.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = !selectedCategory || item.categoria === selectedCategory;

    const matchesPill =
      selectedPill === 'Todos' ||
      ((selectedPill === '100% Subvencionados' || selectedPill === 'Gratuitos') && item.es_gratuito) ||
      (selectedPill === 'En Directo' && item.fecha_inicio.toLowerCase().includes('directo')) ||
      selectedPill === 'Certificaciones Oficiales';

    return matchesSearch && matchesCategory && matchesPill;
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
              <Text style={styles.eyebrowText}>FORMACIÓN SUBVENCIONADA & CERTIFICACIONES</Text>
            </View>
            <Text style={[styles.pageTitle, isDesktop && styles.pageTitleDesktop, { color: colors.text }]}>
              Catálogo de Cursos Oficiales y Especialización
            </Text>
            <Text style={[styles.pageSubtitle, { color: colors.textMuted }]}>
              Cursos 100% gratuitos para personas empleadas y desempleadas financiados por fondos europeos y estatales.
            </Text>
          </View>

          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.statValue, { color: colors.text }]}>+50</Text>
              <Text style={styles.statLabel}>PROGRAMAS ACTIVOS</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.statValue, { color: '#059669' }]}>100%</Text>
              <Text style={styles.statLabel}>SUBVENCIONADO</Text>
            </View>
          </View>
        </View>

        {/* 4 Category Cards */}
        <View style={[styles.categoriesGrid, isDesktop && styles.categoriesGridDesktop]}>
          {CATEGORIES.map(({ key, label, count, Icon }) => {
            const active = selectedCategory === key;
            return (
              <TouchableOpacity
                key={key}
                style={[
                  styles.categoryCard,
                  isDesktop && styles.categoryCardDesktop,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                  active && styles.categoryCardActive,
                ]}
                onPress={() => setSelectedCategory(active ? null : key)}
                activeOpacity={0.8}
              >
                <View style={styles.categoryIconBox}>
                  <Icon size={18} color="#2563eb" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.categoryTitle, { color: colors.text }]}>{label}</Text>
                  <Text style={[styles.categoryCount, { color: colors.textMuted }]}>{count}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Search & Filter Box */}
        <View style={[styles.filterCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.searchBox, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
            <Search size={16} color="#94a3b8" />
            <TextInput
              style={[styles.searchInput, { color: colors.text }]}
              placeholder="Buscar cursos por tecnología, temática o titulación..."
              placeholderTextColor="#94a3b8"
              value={search}
              onChangeText={setSearch}
            />
          </View>

          <View style={styles.pillsRow}>
            <Text style={styles.pillsPrefix}>Modalidad:</Text>
            {MODALIDAD_PILLS.map((pill) => {
              const active = selectedPill === pill;
              return (
                <TouchableOpacity
                  key={pill}
                  style={[styles.pill, active && styles.pillActive]}
                  onPress={() => setSelectedPill(pill)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.pillText, active && styles.pillTextActive]}>{pill}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* 2-Column Courses Grid */}
        {loading ? (
          <ActivityIndicator size="large" color="#2563eb" style={{ marginTop: 40 }} />
        ) : (
          <View style={[styles.cardsGrid, isDesktop && styles.cardsGridDesktop]}>
            {filteredCourses.map((item) => {
              const ribbon = getRibbonPalette(item.ribbonTone);
              const isSaved = !!savedIds[item.id];
              return (
                <View
                  key={item.id}
                  style={[
                    styles.card,
                    isDesktop && styles.cardDesktop,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                  ]}
                >
                  {/* Top Ribbon */}
                  <View style={[styles.cardRibbon, { backgroundColor: ribbon.bg }]}>
                    <Award size={13} color={ribbon.text} />
                    <Text style={[styles.cardRibbonText, { color: ribbon.text }]}>
                      {item.ribbonText || item.entidad}
                    </Text>
                  </View>

                  <View style={styles.cardBody}>
                    <View style={styles.cardTitleRow}>
                      <Text style={[styles.cardTitle, { color: colors.text }]}>{item.titulo}</Text>
                      <TouchableOpacity
                        style={styles.bookmarkSquare}
                        onPress={() => setSavedIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                      >
                        <Bookmark
                          size={15}
                          color={isSaved ? '#2563eb' : '#94a3b8'}
                          fill={isSaved ? '#2563eb' : 'transparent'}
                        />
                      </TouchableOpacity>
                    </View>

                    <View style={styles.metaRow}>
                      <Clock size={13} color="#94a3b8" />
                      <Text style={styles.metaText}>{item.duracion}</Text>
                      <Text style={styles.metaDot}>·</Text>
                      <Text style={styles.metaText}>{item.nivel}</Text>
                      <Text style={styles.metaDot}>·</Text>
                      <Text style={styles.metaText}>{item.fecha_inicio || item.modalidad}</Text>
                    </View>

                    {/* Verified badge or tags */}
                    <View style={styles.badgesRow}>
                      {item.verifiedLabel && (
                        <View style={styles.verifiedTag}>
                          <CheckCircle2 size={12} color="#2563eb" />
                          <Text style={styles.verifiedTagText}>{item.verifiedLabel}</Text>
                        </View>
                      )}
                      {item.tags.map((tag, idx) => (
                        <View key={idx} style={styles.skillTag}>
                          <Text style={styles.skillTagText}>{tag}</Text>
                        </View>
                      ))}
                    </View>

                    {/* Rating */}
                    {item.rating && (
                      <View style={styles.ratingRow}>
                        <View style={styles.ratingBadge}>
                          <Star size={11} color="#d97706" fill="#d97706" />
                          <Text style={styles.ratingValue}>{item.rating}</Text>
                        </View>
                        <Text style={styles.ratingCount}>
                          {item.alumnosLabel || `(${item.resenas || 120} alumnos titulados)`}
                        </Text>
                      </View>
                    )}

                    {/* Footer */}
                    <View style={[styles.cardFooter, { borderTopColor: colors.borderLight }]}>
                      <View>
                        <Text style={styles.matriculaLabel}>MATRÍCULA</Text>
                        <Text style={[styles.matriculaPrice, { color: colors.text }]}>
                          {item.matriculaLabel || item.precio}
                        </Text>
                      </View>

                      <TouchableOpacity
                        style={styles.ctaBtn}
                        onPress={() =>
                          Alert.alert('Inscripción', `Has iniciado el proceso para "${item.titulo}".`)
                        }
                        activeOpacity={0.85}
                      >
                        <Text style={styles.ctaBtnText}>{item.ctaLabel || 'Inscribirme gratis'}</Text>
                        <ArrowUpRight size={14} color="#ffffff" />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        )}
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
    paddingHorizontal: 22,
    alignItems: 'center',
    minWidth: 132,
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
  categoriesGrid: {
    gap: 12,
    marginBottom: 20,
  },
  categoriesGridDesktop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 16,
  },
  categoryCardDesktop: {
    flex: 1,
  },
  categoryCardActive: {
    borderColor: '#2563eb',
    backgroundColor: '#eff6ff',
  },
  categoryIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#eff6ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0f172a',
  },
  categoryCount: {
    fontSize: 11.5,
    color: '#64748b',
    marginTop: 2,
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
  pillsPrefix: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#64748b',
    marginRight: 4,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
  },
  pillActive: {
    backgroundColor: '#0f172a',
  },
  pillText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#475569',
  },
  pillTextActive: {
    color: '#ffffff',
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
    overflow: 'hidden',
    width: '100%',
  },
  cardDesktop: {
    width: '49%',
  },
  cardRibbon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  cardRibbonText: {
    fontSize: 12,
    fontWeight: '700',
  },
  cardBody: {
    padding: 20,
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 10,
  },
  cardTitle: {
    flex: 1,
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0f172a',
    lineHeight: 22,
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
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 7,
    marginBottom: 14,
  },
  metaText: {
    fontSize: 12.5,
    color: '#64748b',
  },
  metaDot: {
    color: '#cbd5e1',
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  verifiedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#dbeafe',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  verifiedTagText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#2563eb',
  },
  skillTag: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  skillTagText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#475569',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#fef3c7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  ratingValue: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#b45309',
  },
  ratingCount: {
    fontSize: 12,
    color: '#64748b',
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 14,
  },
  matriculaLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#94a3b8',
    letterSpacing: 0.4,
  },
  matriculaPrice: {
    fontSize: 14.5,
    fontWeight: '800',
    color: '#0f172a',
    marginTop: 2,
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
});
