import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  useWindowDimensions,
} from 'react-native';
import { Search, ArrowUpRight, Plus } from 'lucide-react-native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

interface EmpresaOfertasScreenProps {
  onNavigate?: (route: 'candidatos' | 'publicar') => void;
}

const STATUS_FILTERS = ['Todas', 'Activas', 'Borradores', 'Cerradas', 'Con alerta SLA'];

export default function EmpresaOfertasScreen({ onNavigate }: EmpresaOfertasScreenProps) {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  const { colors, isDark } = useTheme();
  const { employerOffers } = useAuth();

  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('Todas');

  const filtered = employerOffers.filter((offer) => {
    const matchesSearch =
      !search ||
      offer.title.toLowerCase().includes(search.toLowerCase()) ||
      offer.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));

    const matchesFilter =
      activeFilter === 'Todas' ||
      (activeFilter === 'Activas' && offer.status === 'Activa') ||
      (activeFilter === 'Borradores' && offer.status === 'Borrador') ||
      (activeFilter === 'Cerradas' && offer.status === 'Cerrada') ||
      (activeFilter === 'Con alerta SLA' && offer.slaText.includes('pendiente'));

    return matchesSearch && matchesFilter;
  });

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.pageContainer}>
        {/* Page Header */}
        <View style={[styles.headerRow, isDesktop && styles.headerRowDesktop]}>
          <View style={{ flex: 1 }}>
            <View style={styles.eyebrow}>
              <Text style={styles.eyebrowText}>GESTIÓN DE VACANTES & TRANSPARENCIA SALARIAL</Text>
            </View>
            <Text style={[styles.pageTitle, { color: colors.text }]}>Mis Ofertas Publicadas</Text>
            <Text style={[styles.pageSub, { color: colors.textMuted }]}>
              Controla tus procesos activos, embudos de selección y compromiso de respuesta &lt; 24h.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => onNavigate?.('publicar')}
            activeOpacity={0.85}
          >
            <Plus size={15} color="#ffffff" />
            <Text style={styles.primaryBtnText}>Publicar oferta</Text>
          </TouchableOpacity>
        </View>

        {/* Search & Filter Card */}
        <View style={[styles.filterCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.searchBox, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
            <Search size={16} color="#94a3b8" />
            <TextInput
              style={[styles.searchInput, { color: colors.text }]}
              placeholder="Buscar vacante por título, tecnología o perfil profesional..."
              placeholderTextColor="#94a3b8"
              value={search}
              onChangeText={setSearch}
            />
          </View>

          <View style={styles.pillsRow}>
            {STATUS_FILTERS.map((f) => {
              const active = activeFilter === f;
              return (
                <TouchableOpacity
                  key={f}
                  style={[
                    styles.pill,
                    { backgroundColor: colors.pillBg },
                    active && (isDark ? { backgroundColor: '#2563eb' } : styles.pillActive),
                  ]}
                  onPress={() => setActiveFilter(f)}
                >
                  <Text
                    style={[
                      styles.pillText,
                      { color: colors.textSecondary },
                      active && styles.pillTextActive,
                    ]}
                  >
                    {f}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* 2-Column Offers Grid */}
        <View style={[styles.grid, isDesktop && styles.gridDesktop]}>
          {filtered.map((offer) => (
            <View
              key={offer.id}
              style={[
                styles.card,
                isDesktop && styles.cardDesktop,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <View style={styles.badgesRow}>
                <View style={offer.status === 'Activa' ? styles.greenBadge : styles.amberBadge}>
                  <Text style={offer.status === 'Activa' ? styles.greenBadgeText : styles.amberBadgeText}>
                    {offer.status}
                  </Text>
                </View>
                <View style={styles.blueBadge}>
                  <Text style={styles.blueBadgeText}>{offer.modality}</Text>
                </View>
                <View style={styles.greenBadge}>
                  <Text style={styles.greenBadgeText}>{offer.salary}</Text>
                </View>
              </View>

              <Text style={[styles.cardTitle, { color: colors.text }]}>{offer.title}</Text>

              {/* 4-Box Pipeline */}
              <View style={styles.funnelRow}>
                <View style={[styles.funnelBox, { backgroundColor: colors.surfaceAlt, borderColor: colors.borderLight }]}>
                  <Text style={[styles.funnelVal, { color: '#2563eb' }]}>{offer.nuevos}</Text>
                  <Text style={[styles.funnelLbl, { color: colors.textMuted }]}>Nuevos</Text>
                </View>
                <View style={[styles.funnelBox, { backgroundColor: colors.surfaceAlt, borderColor: colors.borderLight }]}>
                  <Text style={[styles.funnelVal, { color: colors.text }]}>{offer.revision}</Text>
                  <Text style={[styles.funnelLbl, { color: colors.textMuted }]}>Revisión</Text>
                </View>
                <View style={[styles.funnelBox, { backgroundColor: colors.surfaceAlt, borderColor: colors.borderLight }]}>
                  <Text style={[styles.funnelVal, { color: colors.text }]}>{offer.entrevista}</Text>
                  <Text style={[styles.funnelLbl, { color: colors.textMuted }]}>Entrevista</Text>
                </View>
                <View style={[styles.funnelBox, { backgroundColor: colors.surfaceAlt, borderColor: colors.borderLight }]}>
                  <Text style={[styles.funnelVal, { color: '#059669' }]}>{offer.finalistas}</Text>
                  <Text style={[styles.funnelLbl, { color: colors.textMuted }]}>Finalistas</Text>
                </View>
              </View>

              <View style={[styles.cardFooter, { borderTopColor: colors.borderLight }]}>
                <Text style={[styles.slaText, { color: colors.textSecondary }]}>{offer.slaText}</Text>
                <View style={styles.footerBtns}>
                  <TouchableOpacity
                    style={[styles.outlineBtn, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}
                    onPress={() => Alert.alert('Editar oferta', `Editando "${offer.title}"`)}
                  >
                    <Text style={[styles.outlineBtnText, { color: colors.text }]}>Editar</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.darkBtn}
                    onPress={() => onNavigate?.('candidatos')}
                  >
                    <Text style={styles.darkBtnText}>Ver candidatos</Text>
                    <ArrowUpRight size={13} color="#ffffff" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingVertical: 26, paddingHorizontal: 20, paddingBottom: 56 },
  pageContainer: { maxWidth: 1220, width: '100%', alignSelf: 'center' },
  headerRow: { gap: 14, marginBottom: 20 },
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
  pageTitle: { fontSize: 26, fontWeight: '800', marginBottom: 4 },
  pageSub: { fontSize: 13.5 },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#2563eb',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  primaryBtnText: { color: '#ffffff', fontSize: 13, fontWeight: '700' },
  filterCard: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 20, gap: 12 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    height: 44,
  },
  searchInput: { flex: 1, fontSize: 13.5 },
  pillsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pill: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  pillActive: { backgroundColor: '#0f172a' },
  pillText: { fontSize: 12, fontWeight: '600' },
  pillTextActive: { color: '#ffffff', fontWeight: '700' },
  grid: { gap: 16 },
  gridDesktop: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { borderRadius: 16, borderWidth: 1, padding: 20, width: '100%' },
  cardDesktop: { width: '49%' },
  badgesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginBottom: 10 },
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
  cardTitle: { fontSize: 17, fontWeight: '800', marginBottom: 14 },
  funnelRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  funnelBox: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    paddingVertical: 10,
    alignItems: 'center',
  },
  funnelVal: { fontSize: 16, fontWeight: '800' },
  funnelLbl: { fontSize: 10.5, marginTop: 2 },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 10,
    borderTopWidth: 1,
    paddingTop: 14,
  },
  slaText: { fontSize: 12, fontWeight: '600' },
  footerBtns: { flexDirection: 'row', gap: 8 },
  outlineBtn: { borderWidth: 1, paddingHorizontal: 13, paddingVertical: 8, borderRadius: 9 },
  outlineBtnText: { fontSize: 12, fontWeight: '700' },
  darkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#0f172a',
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 9,
  },
  darkBtnText: { color: '#ffffff', fontSize: 12, fontWeight: '700' },
});
