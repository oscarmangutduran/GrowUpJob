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
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Video,
  MessageSquare,
} from 'lucide-react-native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

interface EmpresaDashboardScreenProps {
  onNavigate?: (route: 'ofertas' | 'candidatos' | 'publicar' | 'reputacion') => void;
}

export default function EmpresaDashboardScreen({ onNavigate }: EmpresaDashboardScreenProps) {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  const isMobile = width < 640;
  const { colors, isDark } = useTheme();
  const { employerOffers } = useAuth();

  const activeOffers = employerOffers.filter((o) => o.status === 'Activa');
  const totalCandidates = employerOffers.reduce(
    (acc, o) => acc + o.nuevos + o.revision + o.entrevista + o.finalistas,
    0
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.pageContainer}>
        {/* Dark Navy Hero Banner */}
        <View style={[styles.darkHero, isDesktop && styles.darkHeroDesktop]}>
          <View style={{ flex: 1 }}>
            <View style={styles.heroEyebrowRow}>
              <Text style={styles.heroEyebrow}>ESTADO ANTIGHOSTING & RENDIMIENTO</Text>
              <View style={styles.emeraldPill}>
                <CheckCircle2 size={11} color="#34d399" />
                <Text style={styles.emeraldPillText}>99.2% SLA CUMPLIDO</Text>
              </View>
            </View>
            <Text style={[styles.heroTitle, isDesktop && styles.heroTitleDesktop]}>
              Tu tiempo medio de respuesta es de 14 horas (Top 3% empresas)
            </Text>
            <Text style={styles.heroSub}>
              Mantienes activa la insignia <Text style={styles.heroBold}>0% Ghosting Garantizado</Text>. Tienes{' '}
              <Text style={styles.heroBold}>3 candidaturas nuevas</Text> que requieren revisión antes de 12 horas
              para conservar el sello.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.heroBtn}
            onPress={() => onNavigate?.('publicar')}
            activeOpacity={0.85}
          >
            <Text style={styles.heroBtnText}>+ Publicar nueva oferta</Text>
            <ArrowRight size={15} color="#ffffff" />
          </TouchableOpacity>
        </View>

        {/* 4 KPI Cards */}
        <View style={[styles.kpiGrid, isDesktop && styles.kpiGridDesktop]}>
          <View
            style={[
              styles.kpiCard,
              isDesktop ? styles.kpiCardDesktop : styles.kpiCardHalf,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={styles.kpiLabel}>VACANTES ACTIVAS</Text>
            <Text style={[styles.kpiVal, { color: colors.text }]}>{activeOffers.length}</Text>
            <Text style={styles.kpiDelta}>+1 esta semana</Text>
          </View>

          <View
            style={[
              styles.kpiCard,
              isDesktop ? styles.kpiCardDesktop : styles.kpiCardHalf,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={styles.kpiLabel}>CANDIDATOS TOTALES</Text>
            <Text style={[styles.kpiVal, { color: '#2563eb' }]}>{totalCandidates || 128}</Text>
            <Text style={styles.kpiDelta}>34 con insignias verificadas</Text>
          </View>

          <View
            style={[
              styles.kpiCard,
              isDesktop ? styles.kpiCardDesktop : styles.kpiCardHalf,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={styles.kpiLabel}>TIEMPO MEDIO RESPUESTA</Text>
            <Text style={[styles.kpiVal, { color: '#059669' }]}>14h</Text>
            <Text style={styles.kpiDelta}>Objetivo SLA &lt; 24h</Text>
          </View>

          <View
            style={[
              styles.kpiCard,
              isDesktop ? styles.kpiCardDesktop : styles.kpiCardHalf,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={styles.kpiLabel}>VALORACIÓN ENTREVISTAS</Text>
            <Text style={[styles.kpiVal, { color: colors.text }]}>4.8 ★</Text>
            <Text style={styles.kpiDelta}>Basado en 26 reseñas</Text>
          </View>
        </View>

        {/* Main 2-Column Content */}
        <View style={[styles.twoCol, isDesktop && styles.twoColDesktop]}>
          {/* Left: Vacantes Activas & SLA */}
          <View
            style={[
              styles.card,
              isDesktop && { flex: 1.4 },
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View style={styles.cardHeader}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.cardTitle, { color: colors.text }]}>
                  Vacantes Activas & Cumplimiento SLA
                </Text>
                <Text style={[styles.cardSub, { color: colors.textMuted }]}>
                  Seguimiento en tiempo real de candidatos y respuestas
                </Text>
              </View>
              <View style={styles.blueBadge}>
                <Text style={styles.blueBadgeText}>{activeOffers.length} activas</Text>
              </View>
            </View>

            {activeOffers.slice(0, 4).map((offer, idx) => (
              <View
                key={offer.id}
                style={[
                  styles.offerRow,
                  isMobile && styles.offerRowMobile,
                  idx > 0 && { borderTopWidth: 1, borderTopColor: colors.borderLight },
                ]}
              >
                <View style={{ flex: 1, width: '100%' }}>
                  <View style={styles.offerTitleRow}>
                    <Text style={[styles.offerTitle, { color: colors.text }]}>{offer.title}</Text>
                    <View style={styles.greenBadge}>
                      <Text style={styles.greenBadgeText}>{offer.salary}</Text>
                    </View>
                  </View>
                  <Text style={[styles.offerMeta, { color: colors.textMuted }]}>
                    {offer.modality} · {offer.nuevos + offer.revision + offer.entrevista + offer.finalistas} candidatos ·{' '}
                    {offer.entrevista} entrevistas
                  </Text>
                  <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
                    <View style={[styles.progressFill, { width: `${offer.slaPercent || 95}%` }]} />
                  </View>
                </View>

                <TouchableOpacity
                  style={[
                    styles.outlineBtn,
                    { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
                  ]}
                  onPress={() => onNavigate?.('candidatos')}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.outlineBtnText, { color: colors.text }]}>Ver pipeline</Text>
                  <ArrowUpRight size={13} color={colors.text} />
                </TouchableOpacity>
              </View>
            ))}
          </View>

          {/* Right: Alertas SLA & Agenda */}
          <View
            style={[
              styles.card,
              isDesktop && { flex: 1 },
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View style={styles.cardHeader}>
              <Text style={[styles.cardTitle, { color: colors.text }]}>Alertas SLA & Agenda</Text>
              <View style={styles.amberBadge}>
                <Text style={styles.amberBadgeText}>3 pendientes</Text>
              </View>
            </View>

            <View style={styles.alertRow}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.alertTitle, { color: colors.text }]}>Oscar Mangut Durán</Text>
                <Text style={[styles.alertSub, { color: colors.textMuted }]}>
                  Senior Full Stack · 98% Match · Nivel 4
                </Text>
                <View style={[styles.redBadge, { marginTop: 6 }]}>
                  <Clock size={11} color="#dc2626" />
                  <Text style={styles.redBadgeText}>Responder en &lt; 8h</Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.darkBtn}
                onPress={() => onNavigate?.('candidatos')}
                activeOpacity={0.85}
              >
                <Text style={styles.darkBtnText}>Revisar</Text>
              </TouchableOpacity>
            </View>

            <View style={[styles.alertRow, { borderTopWidth: 1, borderTopColor: colors.borderLight }]}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.alertTitle, { color: colors.text }]}>
                  Entrevista Técnica · Laura Gómez
                </Text>
                <Text style={[styles.alertSub, { color: colors.textMuted }]}>
                  Hoy 16:00 CET · Google Meet con CTO
                </Text>
                <View style={[styles.blueBadge, { marginTop: 6, alignSelf: 'flex-start' }]}>
                  <Video size={11} color="#2563eb" />
                  <Text style={styles.blueBadgeText}>Enlace listo</Text>
                </View>
              </View>
              <TouchableOpacity
                style={[
                  styles.outlineBtn,
                  { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
                ]}
                onPress={() => Alert.alert('Sala de Entrevista', 'Conectando con Google Meet...')}
              >
                <Text style={[styles.outlineBtnText, { color: colors.text }]}>Unirse</Text>
              </TouchableOpacity>
            </View>

            <View style={[styles.alertRow, { borderTopWidth: 1, borderTopColor: colors.borderLight }]}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.alertTitle, { color: colors.text }]}>
                  Feedback técnico pendiente
                </Text>
                <Text style={[styles.alertSub, { color: colors.textMuted }]}>
                  2 candidatos finalizaron test de Cloud
                </Text>
                <View
                  style={[
                    styles.greenBadge,
                    isDark && { backgroundColor: 'rgba(16, 185, 129, 0.16)' },
                    { marginTop: 6, alignSelf: 'flex-start' },
                  ]}
                >
                  <MessageSquare size={11} color="#059669" />
                  <Text style={styles.greenBadgeText}>Enviar feedback</Text>
                </View>
              </View>
              <TouchableOpacity
                style={[
                  styles.outlineBtn,
                  { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
                ]}
                onPress={() => onNavigate?.('candidatos')}
              >
                <Text style={[styles.outlineBtnText, { color: colors.text }]}>Abrir</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingVertical: 24, paddingHorizontal: 20, paddingBottom: 56 },
  pageContainer: { maxWidth: 1220, width: '100%', alignSelf: 'center' },
  darkHero: {
    backgroundColor: '#0b1121',
    borderRadius: 16,
    padding: 22,
    gap: 16,
    marginBottom: 20,
  },
  darkHeroDesktop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 28,
    paddingVertical: 26,
  },
  heroEyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 8,
  },
  heroEyebrow: {
    fontSize: 10.5,
    fontWeight: '800',
    color: '#94a3b8',
    letterSpacing: 0.7,
  },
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
  emeraldPillText: { fontSize: 10.5, fontWeight: '800', color: '#34d399' },
  heroTitle: { fontSize: 18.5, fontWeight: '800', color: '#ffffff', marginBottom: 6 },
  heroTitleDesktop: { fontSize: 21 },
  heroSub: { fontSize: 13, color: '#cbd5e1', lineHeight: 19, maxWidth: 600 },
  heroBold: { color: '#ffffff', fontWeight: '700' },
  heroBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#2563eb',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  heroBtnText: { color: '#ffffff', fontSize: 13, fontWeight: '700' },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 20,
  },
  kpiGridDesktop: { flexWrap: 'nowrap', gap: 14 },
  kpiCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
  },
  kpiCardDesktop: { flex: 1 },
  kpiCardHalf: { width: '48%' },
  kpiLabel: { fontSize: 10.5, fontWeight: '700', color: '#64748b', letterSpacing: 0.4 },
  kpiVal: { fontSize: 24, fontWeight: '800', marginTop: 6 },
  kpiDelta: { fontSize: 11.5, fontWeight: '700', color: '#059669', marginTop: 4 },
  twoCol: { gap: 18 },
  twoColDesktop: { flexDirection: 'row', alignItems: 'flex-start', gap: 20 },
  card: { borderRadius: 16, borderWidth: 1, padding: 20 },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 14,
  },
  cardTitle: { fontSize: 16, fontWeight: '800' },
  cardSub: { fontSize: 12, marginTop: 2 },
  offerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 14,
    paddingVertical: 14,
  },
  offerRowMobile: { flexDirection: 'column', alignItems: 'flex-start' },
  offerTitleRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  offerTitle: { fontSize: 14.5, fontWeight: '800' },
  offerMeta: { fontSize: 12, marginTop: 4 },
  progressTrack: { height: 7, borderRadius: 4, overflow: 'hidden', marginTop: 8 },
  progressFill: { height: '100%', borderRadius: 4, backgroundColor: '#10b981' },
  alertRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 14,
  },
  alertTitle: { fontSize: 13.5, fontWeight: '800' },
  alertSub: { fontSize: 11.5, marginTop: 2 },
  blueBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 7,
  },
  blueBadgeText: { fontSize: 11, fontWeight: '700', color: '#2563eb' },
  greenBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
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
  redBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fecaca',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 7,
  },
  redBadgeText: { fontSize: 11, fontWeight: '700', color: '#dc2626' },
  outlineBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 9,
  },
  outlineBtnText: { fontSize: 12, fontWeight: '700' },
  darkBtn: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 9,
  },
  darkBtnText: { color: '#ffffff', fontSize: 12, fontWeight: '700' },
});
