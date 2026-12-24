import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Linking,
  useWindowDimensions,
} from 'react-native';
import {
  Search,
  Users,
  GraduationCap,
  Info,
  ArrowUpRight,
  Bookmark,
  AlertCircle,
  Clock,
  CheckCircle2,
} from 'lucide-react-native';
import { api } from '../../services/api';
import { useTheme } from '../../context/ThemeContext';
import { PublicJob } from '../../types/database.types';

interface DesktopPublicJob extends PublicJob {
  grupo?: string;
  statusBanner?: string;
  statusTone?: 'red' | 'green' | 'blue' | 'slate';
  turno?: string;
  titulacion?: string;
  regimen?: string;
  ctaLabel?: string;
  scopeTag?: string;
}

const MOCK_PUBLIC_JOBS: DesktopPublicJob[] = [
  {
    id: 'p1',
    titulo: 'Técnico/a de Gestión de Sistemas e Informática (TIC)',
    organismo: 'Administración General del Estado (AGE) · Ministerio para la Transformación Digital',
    ambito: 'Estado (AGE)',
    tipo: 'Oposición Libre',
    plazas: 450,
    plazo: 'Cierre de plazo inminente (24h)',
    estado: 'Abierta',
    publicado: 'BOE 01/09/2026',
    grupo: 'Grupo A2',
    statusBanner: 'Cierre de plazo inminente (24h)',
    statusTone: 'red',
    turno: 'Turno Libre',
    titulacion: 'Grado / Diplomatura / Ingeniería Técni...',
    regimen: 'Funcionario de Carrera · Oposición libre',
    ctaLabel: 'Ver bases en BOE',
    link: 'https://www.boe.es',
  },
  {
    id: 'p2',
    titulo: 'Cuerpo Administrativo de la Seguridad Social',
    organismo: 'Instituto Nacional de la Seguridad Social (INSS) · Ministerio de Inclusión',
    ambito: 'Estado (AGE)',
    tipo: 'Oposición Libre',
    plazas: 1200,
    plazo: 'Plazo abierto (34 días restantes)',
    estado: 'Abierta',
    publicado: 'BOE 05/09/2026',
    grupo: 'Grupo C1',
    statusBanner: 'Plazo abierto (34 días restantes)',
    statusTone: 'green',
    turno: 'Turno Libre',
    titulacion: 'Bachillerato o Técnico Superior',
    regimen: 'Oposición libre nacional',
    ctaLabel: 'Consultar convocatoria oficial',
    link: 'https://www.boe.es',
  },
  {
    id: 'p3',
    titulo: 'Enfermero/a del Servicio Autonómico de Salud',
    organismo: 'Servicios Sanitarios Regionales · Conselleria de Sanitat',
    ambito: 'Sanitario',
    tipo: 'Concurso-Oposición',
    plazas: 850,
    plazo: 'Listas provisionales de admitidos',
    estado: 'Baremación',
    publicado: 'DOGV 10/09/2026',
    grupo: 'Grupo A2',
    scopeTag: 'SANITARIO',
    statusBanner: 'Listas provisionales de admitidos',
    statusTone: 'blue',
    turno: '850 plazas',
    titulacion: 'Grado en Enfermería',
    regimen: 'Concurso-Oposición · Estatutarios fijos',
    ctaLabel: 'Consultar listas y alegaciones',
    link: 'https://www.boe.es',
  },
  {
    id: 'p4',
    titulo: 'Arquitecto/a Municipal & Urbanismo',
    organismo: 'Ayuntamiento de Valencia · Concejalía de Desarrollo Urbano',
    ambito: 'Local',
    tipo: 'Oposición Libre',
    plazas: 12,
    plazo: 'Oferta de empleo público aprobada (OEP)',
    estado: 'Publicada',
    publicado: 'BOP 12/09/2026',
    grupo: 'Grupo A1',
    scopeTag: 'LOCAL',
    statusBanner: 'Oferta de empleo público aprobada (OEP)',
    statusTone: 'slate',
    turno: 'Turno Libre',
    titulacion: 'Grado o Máster en Arquitectura',
    regimen: 'Turno libre · Funcionario de carrera',
    ctaLabel: 'Activar aviso de publicación',
    link: 'https://www.boe.es',
  },
];

const AMBITO_PILLS = ['Todos', 'Estado (AGE)', 'Comunidades', 'Local', 'Sanitario', 'Docente'];

function getBannerColors(tone?: 'red' | 'green' | 'blue' | 'slate') {
  switch (tone) {
    case 'red':
      return { bg: '#fef2f2', text: '#dc2626', groupBg: '#eff6ff', groupText: '#2563eb' };
    case 'green':
      return { bg: '#ecfdf5', text: '#059669', groupBg: '#fef3c7', groupText: '#d97706' };
    case 'blue':
      return { bg: '#eff6ff', text: '#2563eb', groupBg: '#d1fae5', groupText: '#059669' };
    default:
      return { bg: '#f8fafc', text: '#475569', groupBg: '#f3e8ff', groupText: '#7c3aed' };
  }
}

export default function EmpleoPublicoScreen() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  const { colors } = useTheme();

  const [convocatorias, setConvocatorias] = useState<DesktopPublicJob[]>(MOCK_PUBLIC_JOBS);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedAmbito, setSelectedAmbito] = useState('Todos');
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});

  const fetchPublicJobs = async () => {
    try {
      setLoading(true);
      const data = await api.getPublicJobs();
      if (data && data.length > 0) {
        const mapped: DesktopPublicJob[] = data.map((item, idx) => ({
          ...item,
          grupo: item.titulo.includes('A1') ? 'Grupo A1' : item.titulo.includes('C1') ? 'Grupo C1' : 'Grupo A2',
          statusBanner: item.plazo,
          statusTone: idx === 0 ? 'red' : idx === 1 ? 'green' : idx === 2 ? 'blue' : 'slate',
          turno: item.tipo,
          titulacion: item.requisitos?.[0] || 'Titulación oficial requerida',
          regimen: `${item.tipo} · ${item.publicado}`,
          ctaLabel: idx === 0 ? 'Ver bases en BOE' : 'Consultar convocatoria oficial',
        }));
        setConvocatorias(mapped);
      }
    } catch (e) {
      console.warn('Fallback a datos mock de empleo público:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPublicJobs();
  }, []);

  const filteredConvocatorias = convocatorias.filter((item) => {
    const matchesSearch =
      !search ||
      item.titulo.toLowerCase().includes(search.toLowerCase()) ||
      item.organismo.toLowerCase().includes(search.toLowerCase());

    const matchesAmbito =
      selectedAmbito === 'Todos' ||
      item.ambito.toLowerCase().includes(selectedAmbito.split(' ')[0].toLowerCase()) ||
      (selectedAmbito === 'Estado (AGE)' && item.ambito === 'Estatal');

    return matchesSearch && matchesAmbito;
  });

  const totalPlazas = filteredConvocatorias.reduce((acc, item) => acc + (item.plazas || 0), 0);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.pageContainer}>
        {/* Top Page Header */}
        <View style={[styles.headerRow, isDesktop && styles.headerRowDesktop]}>
          <View style={{ flex: 1 }}>
            <View style={styles.eyebrowPill}>
              <Text style={styles.eyebrowText}>BOLETÍN OFICIAL DEL ESTADO & CCAA</Text>
            </View>
            <Text style={[styles.pageTitle, isDesktop && styles.pageTitleDesktop, { color: colors.text }]}>
              Portal Oficial de Oposiciones & Empleo Público
            </Text>
            <Text style={[styles.pageSubtitle, { color: colors.textMuted }]}>
              Convocatorias verificadas de la Administración General del Estado, CCAA y Entidades Locales.
            </Text>
          </View>

          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.statValue, { color: colors.text }]}>{totalPlazas}</Text>
              <Text style={styles.statLabel}>PLAZAS EN PLAZO</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.statValue, { color: '#2563eb' }]}>{filteredConvocatorias.length}</Text>
              <Text style={styles.statLabel}>CONVOCATORIAS</Text>
            </View>
          </View>
        </View>

        {/* Search & Filter Box */}
        <View style={[styles.filterCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.searchBox, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
            <Search size={16} color="#94a3b8" />
            <TextInput
              style={[styles.searchInput, { color: colors.text }]}
              placeholder="Buscar por titulación, cuerpo, código BOE o localidad..."
              placeholderTextColor="#94a3b8"
              value={search}
              onChangeText={setSearch}
            />
          </View>

          <View style={styles.pillsRow}>
            <Text style={styles.pillsPrefix}>Ámbito:</Text>
            {AMBITO_PILLS.map((pill) => {
              const active = selectedAmbito === pill;
              return (
                <TouchableOpacity
                  key={pill}
                  style={[styles.pill, active && styles.pillActive]}
                  onPress={() => setSelectedAmbito(pill)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.pillText, active && styles.pillTextActive]}>{pill}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Cards Grid */}
        {loading ? (
          <ActivityIndicator size="large" color="#2563eb" style={{ marginTop: 40 }} />
        ) : (
          <View style={[styles.cardsGrid, isDesktop && styles.cardsGridDesktop]}>
            {filteredConvocatorias.map((item) => {
              const banner = getBannerColors(item.statusTone);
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
                  {/* Top Status Banner */}
                  <View style={[styles.cardTopBanner, { backgroundColor: banner.bg }]}>
                    <View style={styles.bannerLeft}>
                      {item.statusTone === 'red' && <AlertCircle size={14} color={banner.text} />}
                      {item.statusTone === 'green' && <Clock size={14} color={banner.text} />}
                      {item.statusTone === 'blue' && <CheckCircle2 size={14} color={banner.text} />}
                      <Text style={[styles.bannerText, { color: banner.text }]}>
                        {item.statusBanner || item.plazo}
                      </Text>
                    </View>

                    <View style={styles.bannerRight}>
                      {item.scopeTag && <Text style={styles.scopeTagText}>{item.scopeTag}</Text>}
                      <View style={[styles.groupBadge, { backgroundColor: banner.groupBg }]}>
                        <Text style={[styles.groupBadgeText, { color: banner.groupText }]}>
                          {item.grupo || 'Grupo A2'}
                        </Text>
                      </View>
                    </View>
                  </View>

                  {/* Body */}
                  <View style={styles.cardBody}>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>{item.titulo}</Text>
                    <Text style={[styles.cardOrganismo, { color: colors.textMuted }]}>{item.organismo}</Text>

                    <View style={styles.infoBoxesRow}>
                      <View style={[styles.infoBox, { backgroundColor: colors.surfaceAlt, borderColor: colors.borderLight }]}>
                        <Users size={15} color="#2563eb" />
                        <View style={{ flex: 1 }}>
                          <Text style={[styles.infoBoxTitle, { color: colors.text }]}>{item.plazas} Plazas</Text>
                          <Text style={[styles.infoBoxSub, { color: colors.textMuted }]}>{item.turno || item.tipo}</Text>
                        </View>
                      </View>

                      <View style={[styles.infoBox, { backgroundColor: colors.surfaceAlt, borderColor: colors.borderLight }]}>
                        <GraduationCap size={15} color="#7c3aed" />
                        <View style={{ flex: 1 }}>
                          <Text style={[styles.infoBoxTitle, { color: colors.text }]} numberOfLines={1}>
                            {item.titulacion || item.requisitos?.[0] || 'Grado Universitario'}
                          </Text>
                          <Text style={[styles.infoBoxSub, { color: colors.textMuted }]}>Titulación mínima</Text>
                        </View>
                      </View>
                    </View>

                    <View style={styles.regimenRow}>
                      <Info size={13} color="#94a3b8" />
                      <Text style={styles.regimenText}>
                        Régimen: {item.regimen || `${item.tipo} · ${item.publicado}`}
                      </Text>
                    </View>

                    {/* Footer CTA */}
                    <View style={styles.cardFooter}>
                      <TouchableOpacity
                        style={styles.ctaBtn}
                        onPress={() => Linking.openURL(item.link || 'https://www.boe.es')}
                        activeOpacity={0.85}
                      >
                        <Text style={styles.ctaBtnText}>
                          {item.ctaLabel || 'Ver bases en BOE'}
                        </Text>
                        <ArrowUpRight size={14} color="#ffffff" />
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.bookmarkSquare}
                        onPress={() => setSavedIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                        activeOpacity={0.75}
                      >
                        <Bookmark
                          size={16}
                          color={isSaved ? '#2563eb' : '#64748b'}
                          fill={isSaved ? '#2563eb' : 'transparent'}
                        />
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
    marginBottom: 24,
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
  cardTopBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  bannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  bannerText: {
    fontSize: 12,
    fontWeight: '700',
  },
  bannerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  scopeTagText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#64748b',
    letterSpacing: 0.4,
  },
  groupBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  groupBadgeText: {
    fontSize: 11,
    fontWeight: '800',
  },
  cardBody: {
    padding: 20,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 4,
  },
  cardOrganismo: {
    fontSize: 12.5,
    color: '#64748b',
    marginBottom: 16,
  },
  infoBoxesRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  infoBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#f1f5f9',
    borderRadius: 10,
    padding: 12,
  },
  infoBoxTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0f172a',
  },
  infoBoxSub: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 2,
  },
  regimenRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 18,
  },
  regimenText: {
    fontSize: 12,
    color: '#64748b',
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  ctaBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#0f172a',
    paddingVertical: 12,
    borderRadius: 10,
  },
  ctaBtnText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
  },
  bookmarkSquare: {
    width: 42,
    height: 42,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
});
