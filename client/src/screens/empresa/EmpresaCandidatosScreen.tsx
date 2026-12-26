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
import { Search, CheckCircle2, Clock } from 'lucide-react-native';
import { useTheme } from '../../context/ThemeContext';

type Stage = 'nuevos' | 'revision' | 'entrevista' | 'finalistas';

interface CandidateItem {
  id: string;
  initials: string;
  avatarColor: string;
  name: string;
  role: string;
  match: number;
  badge: string;
  slaNote: string;
  urgent?: boolean;
  verified: boolean;
  stage: Stage;
}

const INITIAL_CANDIDATES: CandidateItem[] = [
  {
    id: 'c1',
    initials: 'OM',
    avatarColor: '#2563eb',
    name: 'Oscar Mangut Durán',
    role: 'Full Stack & Cloud Architect',
    match: 98,
    badge: 'Nivel 4 · Top 5%',
    slaNote: 'Responder antes de 8h',
    urgent: true,
    verified: true,
    stage: 'nuevos',
  },
  {
    id: 'c2',
    initials: 'CR',
    avatarColor: '#4f46e5',
    name: 'Carlos Ruiz Vela',
    role: 'Senior TypeScript Engineer',
    match: 91,
    badge: 'React · Node',
    slaNote: '19h restantes SLA',
    verified: true,
    stage: 'nuevos',
  },
  {
    id: 'c3',
    initials: 'LG',
    avatarColor: '#059669',
    name: 'Laura Gómez Ruiz',
    role: 'Cloud & Kubernetes Engineer',
    match: 95,
    badge: 'Insignia AWS',
    slaNote: 'Test técnico: 92/100',
    verified: true,
    stage: 'revision',
  },
  {
    id: 'c4',
    initials: 'DM',
    avatarColor: '#d97706',
    name: 'David Martín Sanz',
    role: 'Lead Full Stack Developer',
    match: 94,
    badge: 'Hoy 16:00 CET',
    slaNote: 'Google Meet con CTO',
    verified: true,
    stage: 'entrevista',
  },
  {
    id: 'c5',
    initials: 'AF',
    avatarColor: '#0f172a',
    name: 'Ana Fernández',
    role: 'Staff Frontend Architect',
    match: 96,
    badge: 'Oferta lista · 56K €',
    slaNote: '4.9★ evaluación interna',
    verified: true,
    stage: 'finalistas',
  },
];

const COLUMNS: { key: Stage; title: string; next?: Stage }[] = [
  { key: 'nuevos', title: 'Nuevos', next: 'revision' },
  { key: 'revision', title: 'En Revisión', next: 'entrevista' },
  { key: 'entrevista', title: 'Entrevista', next: 'finalistas' },
  { key: 'finalistas', title: 'Finalistas' },
];

export default function EmpresaCandidatosScreen() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  const isTablet = width >= 640 && width < 1024;
  const { colors, isDark } = useTheme();

  const [candidates, setCandidates] = useState<CandidateItem[]>(INITIAL_CANDIDATES);
  const [search, setSearch] = useState('');
  const [onlyVerified, setOnlyVerified] = useState(true);
  const [highMatch, setHighMatch] = useState(false);

  const advanceCandidate = (id: string, nextStage?: Stage) => {
    if (!nextStage) return;
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, stage: nextStage, urgent: false } : c))
    );
  };

  const filtered = candidates.filter((c) => {
    const matchesSearch =
      !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.role.toLowerCase().includes(search.toLowerCase()) ||
      c.badge.toLowerCase().includes(search.toLowerCase());
    const matchesVerified = !onlyVerified || c.verified;
    const matchesScore = !highMatch || c.match >= 94;
    return matchesSearch && matchesVerified && matchesScore;
  });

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
              <Text style={styles.eyebrowText}>PIPELINE ATS CON INSIGNIAS VERIFICADAS</Text>
            </View>
            <Text style={[styles.pageTitle, { color: colors.text }]}>
              Candidatos · Senior Full Stack Engineer
            </Text>
            <Text style={[styles.pageSub, { color: colors.textMuted }]}>
              Filtra por afinidad ATS, insignias técnicas verificadas y gestiona cada fase sin ghosting.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => Alert.alert('Informe ATS', 'Exportando resumen de candidatos en CSV...')}
          >
            <Text style={styles.primaryBtnText}>Exportar informe</Text>
          </TouchableOpacity>
        </View>

        {/* Search & Filter Pills */}
        <View style={[styles.filterCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.searchBox, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
            <Search size={16} color="#94a3b8" />
            <TextInput
              style={[styles.searchInput, { color: colors.text }]}
              placeholder="Buscar candidato por nombre, stack, perfil profesional o insignia..."
              placeholderTextColor="#94a3b8"
              value={search}
              onChangeText={setSearch}
            />
          </View>

          <View style={styles.pillsRow}>
            <TouchableOpacity
              style={[styles.pill, { backgroundColor: colors.pillBg }, onlyVerified && styles.pillBlue]}
              onPress={() => setOnlyVerified((v) => !v)}
            >
              <CheckCircle2 size={12} color={onlyVerified ? '#ffffff' : colors.textSecondary} />
              <Text style={[styles.pillText, { color: onlyVerified ? '#ffffff' : colors.textSecondary }]}>
                Con Insignias Verificadas
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.pill, { backgroundColor: colors.pillBg }, highMatch && styles.pillBlue]}
              onPress={() => setHighMatch((v) => !v)}
            >
              <Text style={[styles.pillText, { color: highMatch ? '#ffffff' : colors.textSecondary }]}>
                Match ≥ 94%
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Kanban Board */}
        <View
          style={[
            styles.kanbanGrid,
            isDesktop && styles.kanbanDesktop,
            isTablet && styles.kanbanTablet,
          ]}
        >
          {COLUMNS.map((col) => {
            const colItems = filtered.filter((c) => c.stage === col.key);
            return (
              <View
                key={col.key}
                style={[
                  styles.kanbanCol,
                  isDesktop && styles.kanbanColDesktop,
                  isTablet && styles.kanbanColTablet,
                  { backgroundColor: isDark ? '#0f172a' : '#f1f5f9', borderColor: colors.border },
                ]}
              >
                <View style={styles.kanbanHead}>
                  <Text style={[styles.kanbanTitle, { color: colors.text }]}>{col.title}</Text>
                  <View style={styles.countBadge}>
                    <Text style={styles.countBadgeText}>{colItems.length}</Text>
                  </View>
                </View>

                {colItems.map((cand) => (
                  <View
                    key={cand.id}
                    style={[
                      styles.candCard,
                      { backgroundColor: colors.surface, borderColor: colors.border },
                    ]}
                  >
                    <View style={styles.candTop}>
                      <View style={[styles.candAvatar, { backgroundColor: cand.avatarColor }]}>
                        <Text style={styles.candAvatarText}>{cand.initials}</Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.candName, { color: colors.text }]}>{cand.name}</Text>
                        <Text style={[styles.candRole, { color: colors.textMuted }]}>{cand.role}</Text>
                      </View>
                    </View>

                    <View style={styles.candBadges}>
                      <View style={styles.greenBadge}>
                        <Text style={styles.greenBadgeText}>{cand.match}% Match</Text>
                      </View>
                      <View style={styles.blueBadge}>
                        <Text style={styles.blueBadgeText}>{cand.badge}</Text>
                      </View>
                    </View>

                    <View style={styles.slaRow}>
                      <Clock size={11} color={cand.urgent ? '#dc2626' : '#059669'} />
                      <Text
                        style={[
                          styles.slaNote,
                          { color: cand.urgent ? '#dc2626' : colors.textSecondary },
                        ]}
                      >
                        {cand.slaNote}
                      </Text>
                    </View>

                    <View style={styles.candActions}>
                      <TouchableOpacity
                        style={styles.darkBtn}
                        onPress={() =>
                          Alert.alert('CV Indexado ATS', `Mostrando perfil completo e insignias de ${cand.name}.`)
                        }
                      >
                        <Text style={styles.darkBtnText}>Ver CV ATS</Text>
                      </TouchableOpacity>

                      {col.next && (
                        <TouchableOpacity
                          style={[
                            styles.outlineBtn,
                            { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
                          ]}
                          onPress={() => advanceCandidate(cand.id, col.next)}
                        >
                          <Text style={[styles.outlineBtnText, { color: colors.text }]}>Avanzar →</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                ))}
              </View>
            );
          })}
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
  pageTitle: { fontSize: 25, fontWeight: '800', marginBottom: 4 },
  pageSub: { fontSize: 13.5 },
  primaryBtn: {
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
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 13,
    paddingVertical: 6,
    borderRadius: 20,
  },
  pillBlue: { backgroundColor: '#2563eb' },
  pillText: { fontSize: 12, fontWeight: '700' },
  kanbanGrid: { gap: 14 },
  kanbanDesktop: { flexDirection: 'row', alignItems: 'flex-start' },
  kanbanTablet: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  kanbanCol: { borderRadius: 14, borderWidth: 1, padding: 12, gap: 10, width: '100%' },
  kanbanColDesktop: { flex: 1 },
  kanbanColTablet: { width: '48.8%' },
  kanbanHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 4,
    marginBottom: 2,
  },
  kanbanTitle: { fontSize: 13, fontWeight: '800' },
  countBadge: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  countBadgeText: { fontSize: 11, fontWeight: '800', color: '#2563eb' },
  candCard: { borderRadius: 12, borderWidth: 1, padding: 13 },
  candTop: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  candAvatar: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  candAvatarText: { color: '#ffffff', fontSize: 11.5, fontWeight: '800' },
  candName: { fontSize: 13.5, fontWeight: '800' },
  candRole: { fontSize: 11.5 },
  candBadges: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 10 },
  greenBadge: {
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  greenBadgeText: { fontSize: 10.5, fontWeight: '700', color: '#047857' },
  blueBadge: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  blueBadgeText: { fontSize: 10.5, fontWeight: '700', color: '#2563eb' },
  slaRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 10 },
  slaNote: { fontSize: 11, fontWeight: '700' },
  candActions: { flexDirection: 'row', gap: 6 },
  darkBtn: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  darkBtnText: { color: '#ffffff', fontSize: 11.5, fontWeight: '700' },
  outlineBtn: {
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  outlineBtnText: { fontSize: 11.5, fontWeight: '700' },
});
