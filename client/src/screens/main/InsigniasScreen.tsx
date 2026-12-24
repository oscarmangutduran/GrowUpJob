import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  useWindowDimensions,
} from 'react-native';
import {
  Award,
  TrendingUp,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Play,
  Zap,
  Star,
  ChevronRight,
} from 'lucide-react-native';
import { useTheme } from '../../context/ThemeContext';

const MISSIONS = [
  {
    id: 'm1',
    boost: '+15% VISIBILIDAD',
    category: 'Arquitectura de Código',
    categoryTone: 'indigo' as const,
    title: 'Evaluación Práctica React & TypeScript',
    desc: 'Valida tus conocimientos sobre Hooks avanzados, patrones de diseño de componentes y tipado estricto.',
    duration: '15 minutos',
    cta: 'Iniciar Test',
    ctaStyle: 'dark' as const,
  },
  {
    id: 'm2',
    boost: '+20% VISIBILIDAD',
    category: 'Idioma Profesional',
    categoryTone: 'green' as const,
    title: 'Competencia Oral de Inglés C1',
    desc: 'Entrevista interactiva de 3 preguntas situacionales de negocio con transcripción y análisis de fluidez.',
    duration: '8 minutos',
    cta: 'Comenzar Audio',
    ctaStyle: 'blue' as const,
  },
];

const LEVELS = [
  { name: 'Nivel 1 & 2: Iniciado', sub: 'Perfil básico completado', xp: '0 - 400 XP', current: false },
  { name: 'Nivel 3: Profesional', sub: '1 test técnico aprobado', xp: '401 - 700 XP', current: false },
  { name: 'Nivel 4: Destacado (Tú)', sub: '3 tests y CV verificado', xp: '850 XP', current: true },
  { name: 'Nivel 5: Experto Elite', sub: 'Recomendaciones y liderazgo', xp: '1.000+ XP', current: false },
];

export default function InsigniasScreen() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  const { colors, isDark } = useTheme();

  const handleStartMission = (title: string) => {
    Alert.alert(
      'Evaluación Técnica',
      `Iniciando prueba: ${title}.\nRecibirás tu feedback e insignia al completar el test.`
    );
  };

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
              <Text style={styles.eyebrowText}>Acreditación y Reputación Profesional</Text>
            </View>
            <Text style={[styles.pageTitle, isDesktop && styles.pageTitleDesktop, { color: colors.text }]}>
              Insignias y Verificaciones Técnicas
            </Text>
            <Text style={[styles.pageSubtitle, { color: colors.textMuted }]}>
              Demuestra tus habilidades técnicas y blandas con evaluaciones prácticas objetivas. Los perfiles con
              insignias validadas reciben prioridad por parte de las empresas.
            </Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={styles.statLabel}>CREDENCIALES VALIDADAS</Text>
            <Text style={[styles.statValue, { color: colors.text }]}>
              3 <Text style={styles.statTotal}>/ 6</Text>
            </Text>
          </View>
        </View>

        {/* Main 2-Column Layout */}
        <View style={[styles.contentGrid, isDesktop && styles.contentGridDesktop]}>
          {/* Left Column */}
          <View style={styles.leftColumn}>
            {/* Dark Level Banner */}
            <View style={[styles.levelCard, isDesktop && styles.levelCardDesktop]}>
              <View style={{ flex: 1 }}>
                <View style={styles.levelTopRow}>
                  <View style={styles.levelBadge}>
                    <Star size={11} color="#ffffff" fill="#ffffff" />
                    <Text style={styles.levelBadgeText}>Nivel de Confianza</Text>
                  </View>
                  <Text style={styles.levelCountText}>Nivel 4 de 5</Text>
                </View>

                <Text style={styles.levelTitle}>Nivel 4: Candidato Destacado</Text>
                <Text style={styles.levelDesc}>
                  Faltan solo <Text style={styles.levelBold}>150 XP</Text> para desbloquear el{' '}
                  <Text style={styles.levelLink}>Nivel 5: Experto Elite</Text> y la insignia de Liderazgo
                  Técnico.
                </Text>

                <View style={styles.progressHeader}>
                  <Text style={styles.progressValue}>850 / 1.000 XP acumulados</Text>
                  <Text style={styles.progressPercent}>85%</Text>
                </View>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: '85%' }]} />
                </View>
              </View>

              <View style={styles.visibilityBox}>
                <View style={styles.visibilityIconCircle}>
                  <TrendingUp size={20} color="#60a5fa" />
                </View>
                <Text style={styles.visibilityValue}>3.2x</Text>
                <Text style={styles.visibilityLabel}>Mayor Visibilidad</Text>
              </View>
            </View>

            {/* Missions Header */}
            <View style={styles.missionsHeaderRow}>
              <View>
                <Text style={[styles.missionsTitle, { color: colors.text }]}>Misiones para Aumentar Visibilidad</Text>
                <Text style={[styles.missionsSub, { color: colors.textMuted }]}>
                  Supera pruebas cortas y directas para acreditar habilidades en tu CV
                </Text>
              </View>
              <View style={styles.activeTodayPill}>
                <Text style={styles.activeTodayText}>3 activas hoy</Text>
              </View>
            </View>

            {/* Missions List */}
            <View style={styles.missionsList}>
              {MISSIONS.map((m) => (
                <View
                  key={m.id}
                  style={[
                    styles.missionCard,
                    isDesktop && styles.missionCardDesktop,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                  ]}
                >
                  <View style={{ flex: 1 }}>
                    <View style={styles.missionPillsRow}>
                      <View style={styles.boostPill}>
                        <Text style={styles.boostPillText}>{m.boost}</Text>
                      </View>
                      <View
                        style={[
                          styles.catPill,
                          m.categoryTone === 'green' ? styles.catPillGreen : styles.catPillIndigo,
                        ]}
                      >
                        <Text
                          style={[
                            styles.catPillText,
                            m.categoryTone === 'green'
                              ? styles.catPillTextGreen
                              : styles.catPillTextIndigo,
                          ]}
                        >
                          {m.category}
                        </Text>
                      </View>
                    </View>

                    <Text style={[styles.missionTitle, { color: colors.text }]}>{m.title}</Text>
                    <Text style={[styles.missionDesc, { color: colors.textMuted }]}>{m.desc}</Text>

                    <View style={styles.durationRow}>
                      <Clock size={12} color="#94a3b8" />
                      <Text style={styles.durationText}>Duración estimada: {m.duration}</Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    style={m.ctaStyle === 'blue' ? styles.missionBtnBlue : styles.missionBtnDark}
                    onPress={() => handleStartMission(m.title)}
                    activeOpacity={0.85}
                  >
                    <Text style={styles.missionBtnText}>{m.cta}</Text>
                    {m.ctaStyle === 'blue' ? (
                      <Play size={13} color="#ffffff" fill="#ffffff" />
                    ) : (
                      <ArrowUpRight size={14} color="#ffffff" />
                    )}
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>

          {/* Right Column */}
          <View style={isDesktop ? styles.rightColumn : styles.fullColumn}>
            {/* Beneficios de Validación */}
            <View style={[styles.sideCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={styles.benefitsHeader}>
                <View style={styles.zapIconBox}>
                  <Zap size={16} color="#2563eb" />
                </View>
                <View>
                  <Text style={[styles.sideCardTitle, { color: colors.text }]}>Beneficios de Validación</Text>
                  <Text style={[styles.sideCardSub, { color: colors.textMuted }]}>¿Por qué completar insignias?</Text>
                </View>
              </View>

              <View style={styles.benefitsList}>
                <View style={styles.benefitItem}>
                  <CheckCircle2 size={15} color="#059669" style={{ marginTop: 2 }} />
                  <Text style={[styles.benefitText, { color: colors.textSecondary }]}>
                    <Text style={[styles.benefitBold, { color: colors.text }]}>Acceso a entrevistas prioritarias: </Text>
                    Las empresas filtran candidatos con competencias demostradas.
                  </Text>
                </View>
                <View style={styles.benefitItem}>
                  <CheckCircle2 size={15} color="#059669" style={{ marginTop: 2 }} />
                  <Text style={[styles.benefitText, { color: colors.textSecondary }]}>
                    <Text style={[styles.benefitBold, { color: colors.text }]}>Sello de verificación en el CV: </Text>
                    Exporta tu currículum con enlaces criptográficos a tus tests.
                  </Text>
                </View>
                <View style={styles.benefitItem}>
                  <CheckCircle2 size={15} color="#059669" style={{ marginTop: 2 }} />
                  <Text style={[styles.benefitText, { color: colors.textSecondary }]}>
                    <Text style={[styles.benefitBold, { color: colors.text }]}>Garantía de banda salarial: </Text>
                    Perfiles verificados obtienen ofertas un 18% superiores en promedio.
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={[styles.auditLinkRow, { borderTopColor: colors.borderLight }]}
                onPress={() => Alert.alert('Auditoría', 'Todas las evaluaciones son revisadas por referentes técnicos.')}
              >
                <Text style={styles.auditLinkText}>Leer cómo auditamos las pruebas</Text>
                <ChevronRight size={14} color="#2563eb" />
              </TouchableOpacity>
            </View>

            {/* Escala de Niveles GrowUpJob */}
            <View style={[styles.sideCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.sideCardTitle, { marginBottom: 14, color: colors.text }]}>
                Escala de Niveles GrowUpJob
              </Text>
              <View style={styles.levelsList}>
                {LEVELS.map((lvl) => (
                  <View
                    key={lvl.name}
                    style={[
                      styles.levelRowCard,
                      { backgroundColor: colors.surfaceAlt, borderColor: colors.borderLight },
                      lvl.current && (isDark ? { backgroundColor: 'rgba(59, 130, 246, 0.16)', borderColor: 'rgba(96, 165, 250, 0.35)' } : styles.levelRowCardActive),
                    ]}
                  >
                    <View style={{ flex: 1 }}>
                      <Text
                        style={[
                          styles.levelRowName,
                          { color: colors.text },
                          lvl.current && { color: isDark ? '#60a5fa' : '#1d4ed8' },
                        ]}
                      >
                        {lvl.name}
                      </Text>
                      <Text style={[styles.levelRowSub, { color: colors.textMuted }]}>{lvl.sub}</Text>
                    </View>
                    <Text
                      style={[
                        styles.levelRowXp,
                        { color: colors.textSecondary },
                        lvl.current && { color: isDark ? '#60a5fa' : '#2563eb' },
                      ]}
                    >
                      {lvl.xp}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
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
    fontSize: 11,
    fontWeight: '700',
    color: '#2563eb',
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
    maxWidth: 660,
    lineHeight: 20,
  },
  statCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 22,
    alignItems: 'flex-end',
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#94a3b8',
    letterSpacing: 0.4,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
    marginTop: 4,
  },
  statTotal: {
    fontSize: 14,
    fontWeight: '600',
    color: '#94a3b8',
  },
  contentGrid: {
    gap: 22,
  },
  contentGridDesktop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 24,
  },
  leftColumn: {
    flex: 1,
    gap: 20,
  },
  rightColumn: {
    width: 350,
    gap: 18,
  },
  fullColumn: {
    width: '100%',
    gap: 18,
  },
  levelCard: {
    backgroundColor: '#0b1121',
    borderRadius: 18,
    padding: 26,
    gap: 20,
  },
  levelCardDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 24,
  },
  levelTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  levelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#2563eb',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  levelBadgeText: {
    color: '#ffffff',
    fontSize: 11.5,
    fontWeight: '700',
  },
  levelCountText: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '600',
  },
  levelTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
  },
  levelDesc: {
    fontSize: 13.5,
    color: '#cbd5e1',
    lineHeight: 20,
    marginBottom: 20,
  },
  levelBold: {
    color: '#ffffff',
    fontWeight: '800',
  },
  levelLink: {
    color: '#60a5fa',
    fontWeight: '700',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressValue: {
    fontSize: 12,
    color: '#94a3b8',
    fontWeight: '600',
  },
  progressPercent: {
    fontSize: 12.5,
    color: '#ffffff',
    fontWeight: '800',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#1e293b',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: '#6366f1',
  },
  visibilityBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 16,
    paddingVertical: 22,
    paddingHorizontal: 26,
    alignItems: 'center',
    minWidth: 155,
  },
  visibilityIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(59, 130, 246, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(96, 165, 250, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  visibilityValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#ffffff',
  },
  visibilityLabel: {
    fontSize: 11.5,
    color: '#94a3b8',
    marginTop: 2,
  },
  missionsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 4,
  },
  missionsTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
  },
  missionsSub: {
    fontSize: 12.5,
    color: '#64748b',
    marginTop: 2,
  },
  activeTodayPill: {
    backgroundColor: '#fffbeb',
    borderWidth: 1,
    borderColor: '#fde68a',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  activeTodayText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#b45309',
  },
  missionsList: {
    gap: 14,
  },
  missionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 20,
    gap: 14,
  },
  missionCardDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 20,
  },
  missionPillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  boostPill: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 6,
  },
  boostPillText: {
    fontSize: 10.5,
    fontWeight: '800',
    color: '#2563eb',
  },
  catPill: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 6,
  },
  catPillIndigo: {
    backgroundColor: '#eef2ff',
  },
  catPillGreen: {
    backgroundColor: '#ecfdf5',
  },
  catPillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  catPillTextIndigo: {
    color: '#4338ca',
  },
  catPillTextGreen: {
    color: '#047857',
  },
  missionTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 4,
  },
  missionDesc: {
    fontSize: 13,
    color: '#64748b',
    lineHeight: 19,
    marginBottom: 10,
  },
  durationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  durationText: {
    fontSize: 12,
    color: '#94a3b8',
  },
  missionBtnDark: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#0f172a',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  missionBtnBlue: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#2563eb',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  missionBtnText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
  },
  sideCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 20,
  },
  benefitsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  zapIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#eff6ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sideCardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f172a',
  },
  sideCardSub: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 1,
  },
  benefitsList: {
    gap: 14,
    marginBottom: 18,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  benefitText: {
    flex: 1,
    fontSize: 12.5,
    color: '#475569',
    lineHeight: 18,
  },
  benefitBold: {
    fontWeight: '700',
    color: '#0f172a',
  },
  auditLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 14,
  },
  auditLinkText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#2563eb',
  },
  levelsList: {
    gap: 10,
  },
  levelRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#f1f5f9',
    borderRadius: 10,
    padding: 12,
  },
  levelRowCardActive: {
    backgroundColor: '#eff6ff',
    borderColor: '#bfdbfe',
  },
  levelRowName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
  },
  levelRowNameActive: {
    color: '#1d4ed8',
  },
  levelRowSub: {
    fontSize: 11.5,
    color: '#64748b',
    marginTop: 2,
  },
  levelRowXp: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748b',
  },
  levelRowXpActive: {
    color: '#2563eb',
  },
});
