import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Switch,
  Alert,
  useWindowDimensions,
} from 'react-native';
import { ArrowRight, Check, CheckCircle2 } from 'lucide-react-native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { ALL_PROFESSIONAL_PROFILES } from '../../constants/professionalProfiles';

interface EmpresaPublicarScreenProps {
  onPublished?: () => void;
}

const MODALIDADES = ['100% Remoto', 'Híbrido', 'Presencial'];
const JORNADAS = ['Completa', 'Parcial'];
const QUICK_PROFILES = ALL_PROFESSIONAL_PROFILES.slice(0, 12);

export default function EmpresaPublicarScreen({ onPublished }: EmpresaPublicarScreenProps) {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  const { colors, isDark } = useTheme();
  const { addEmployerOffer } = useAuth();

  const [title, setTitle] = useState('Senior Full Stack Engineer (React + Node.js)');
  const [selectedProfiles, setSelectedProfiles] = useState<string[]>(['web', 'devops']);
  const [modality, setModality] = useState('100% Remoto');
  const [jornada, setJornada] = useState('Completa');
  const [salaryMin, setSalaryMin] = useState('48.000');
  const [salaryMax, setSalaryMax] = useState('60.000');
  const [tagsInput, setTagsInput] = useState('React, Node.js, TypeScript, AWS');
  const [antighosting, setAntighosting] = useState(true);

  const toggleProfile = (id: string) => {
    setSelectedProfiles((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const parsedTags = tagsInput
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const qualityScore =
    (title.trim() ? 25 : 0) +
    (salaryMin.trim() && salaryMax.trim() ? 25 : 0) +
    (antighosting ? 26 : 0) +
    (selectedProfiles.length > 0 && parsedTags.length > 0 ? 20 : 0);

  const handlePublish = (status: 'Activa' | 'Borrador') => {
    if (!title.trim()) {
      Alert.alert('Título obligatorio', 'Introduce un título para la oferta.');
      return;
    }

    const minShort = salaryMin.replace('.000', 'K').replace('€', '').trim();
    const maxShort = salaryMax.replace('.000', 'K').replace('€', '').trim();

    addEmployerOffer({
      id: `emp-${Date.now()}`,
      title: title.trim(),
      salary: `${minShort} – ${maxShort} €`,
      modality,
      jornada,
      status,
      nuevos: 0,
      revision: 0,
      entrevista: 0,
      finalistas: 0,
      slaText: status === 'Activa' ? 'Recién publicada · SLA < 24h' : 'Pendiente de publicación',
      slaPercent: status === 'Activa' ? 100 : 0,
      tags: parsedTags.length > 0 ? parsedTags : ['Tech'],
      antighosting,
    });

    Alert.alert(
      status === 'Activa' ? 'Oferta Publicada' : 'Borrador Guardado',
      `"${title.trim()}" se ha añadido a tus ofertas.`
    );
    onPublished?.();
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
              <Text style={styles.eyebrowText}>CREACIÓN DE VACANTE VERIFICADA</Text>
            </View>
            <Text style={[styles.pageTitle, { color: colors.text }]}>
              Publicar Nueva Oferta de Empleo
            </Text>
            <Text style={[styles.pageSub, { color: colors.textMuted }]}>
              Las ofertas con rango salarial transparente y compromiso &lt;24h reciben 3.4x más candidatos cualificados.
            </Text>
          </View>

          <View style={styles.headerBtns}>
            <TouchableOpacity
              style={[styles.outlineBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
              onPress={() => handlePublish('Borrador')}
            >
              <Text style={[styles.outlineBtnText, { color: colors.text }]}>Guardar borrador</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.primaryBtn} onPress={() => handlePublish('Activa')}>
              <Text style={styles.primaryBtnText}>Publicar oferta</Text>
              <ArrowRight size={15} color="#ffffff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* 2-Column Layout */}
        <View style={[styles.twoCol, isDesktop && styles.twoColDesktop]}>
          {/* Left Form */}
          <View
            style={[
              styles.card,
              isDesktop && { flex: 1.4 },
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View style={styles.formGroup}>
              <Text style={[styles.label, { color: colors.textSecondary }]}>TÍTULO DEL PUESTO</Text>
              <TextInput
                style={[
                  styles.input,
                  { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text },
                ]}
                value={title}
                onChangeText={setTitle}
                placeholder="Ej. Senior Full Stack Engineer"
                placeholderTextColor="#94a3b8"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={[styles.label, { color: colors.textSecondary }]}>
                PERFILES PROFESIONALES ASOCIADOS (MULTISELECCIÓN)
              </Text>
              <View style={styles.chipsWrap}>
                {QUICK_PROFILES.map((p) => {
                  const active = selectedProfiles.includes(p.id);
                  return (
                    <TouchableOpacity
                      key={p.id}
                      style={[
                        styles.chip,
                        { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
                        active &&
                          (isDark
                            ? { backgroundColor: 'rgba(59, 130, 246, 0.2)', borderColor: '#3b82f6' }
                            : styles.chipActive),
                      ]}
                      onPress={() => toggleProfile(p.id)}
                    >
                      {active && <Check size={11} color={isDark ? '#60a5fa' : '#2563eb'} />}
                      <Text
                        style={[
                          styles.chipText,
                          { color: colors.textSecondary },
                          active && { color: isDark ? '#60a5fa' : '#2563eb', fontWeight: '700' },
                        ]}
                      >
                        {p.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View style={styles.rowTwo}>
              <View style={[styles.formGroup, { flex: 1 }]}>
                <Text style={[styles.label, { color: colors.textSecondary }]}>MODALIDAD</Text>
                <View style={styles.segmentRow}>
                  {MODALIDADES.map((m) => (
                    <TouchableOpacity
                      key={m}
                      style={[
                        styles.segBtn,
                        { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
                        modality === m && styles.segBtnActive,
                      ]}
                      onPress={() => setModality(m)}
                    >
                      <Text
                        style={[
                          styles.segText,
                          { color: colors.textSecondary },
                          modality === m && { color: '#2563eb', fontWeight: '700' },
                        ]}
                      >
                        {m}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={[styles.formGroup, { flex: 0.7 }]}>
                <Text style={[styles.label, { color: colors.textSecondary }]}>JORNADA</Text>
                <View style={styles.segmentRow}>
                  {JORNADAS.map((j) => (
                    <TouchableOpacity
                      key={j}
                      style={[
                        styles.segBtn,
                        { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
                        jornada === j && styles.segBtnActive,
                      ]}
                      onPress={() => setJornada(j)}
                    >
                      <Text
                        style={[
                          styles.segText,
                          { color: colors.textSecondary },
                          jornada === j && { color: '#2563eb', fontWeight: '700' },
                        ]}
                      >
                        {j}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>

            <View style={styles.rowTwo}>
              <View style={[styles.formGroup, { flex: 1 }]}>
                <Text style={[styles.label, { color: colors.textSecondary }]}>SALARIO MÍNIMO (€/AÑO)</Text>
                <TextInput
                  style={[
                    styles.input,
                    { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text },
                  ]}
                  value={salaryMin}
                  onChangeText={setSalaryMin}
                />
              </View>
              <View style={[styles.formGroup, { flex: 1 }]}>
                <Text style={[styles.label, { color: colors.textSecondary }]}>SALARIO MÁXIMO (€/AÑO)</Text>
                <TextInput
                  style={[
                    styles.input,
                    { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text },
                  ]}
                  value={salaryMax}
                  onChangeText={setSalaryMax}
                />
              </View>
            </View>

            <View style={styles.formGroup}>
              <Text style={[styles.label, { color: colors.textSecondary }]}>
                TECNOLOGÍAS Y ETIQUETAS (SEPARADAS POR COMA)
              </Text>
              <TextInput
                style={[
                  styles.input,
                  { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text },
                ]}
                value={tagsInput}
                onChangeText={setTagsInput}
              />
            </View>

            <View
              style={[
                styles.antighostingBox,
                isDark && {
                  backgroundColor: 'rgba(16, 185, 129, 0.14)',
                  borderColor: 'rgba(52, 211, 153, 0.35)',
                },
              ]}
            >
              <View style={{ flex: 1, paddingRight: 10 }}>
                <Text style={[styles.antiTitle, isDark && { color: '#34d399' }]}>
                  ✓ Compromiso Antighosting Activado
                </Text>
                <Text style={[styles.antiSub, isDark && { color: '#a7f3d0' }]}>
                  Respuesta garantizada en menos de 24h y feedback técnico tras entrevista.
                </Text>
              </View>
              <Switch
                value={antighosting}
                onValueChange={setAntighosting}
                trackColor={{ false: '#cbd5e1', true: '#059669' }}
                thumbColor="#ffffff"
              />
            </View>
          </View>

          {/* Right Live Preview & Quality Score */}
          <View style={[styles.rightCol, isDesktop && { flex: 1 }]}>
            <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.previewHeading, { color: colors.textMuted }]}>
                VISTA PREVIA PARA CANDIDATOS
              </Text>
              <View
                style={[
                  styles.previewBox,
                  { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
                ]}
              >
                <View style={styles.previewTop}>
                  <View style={styles.previewLogo}>
                    <Text style={styles.previewLogoText}>N</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <View style={styles.previewCompanyRow}>
                      <Text style={[styles.previewCompany, { color: colors.textSecondary }]}>
                        NexTech Solutions
                      </Text>
                      <View style={styles.blueBadge}>
                        <CheckCircle2 size={10} color="#2563eb" />
                        <Text style={styles.blueBadgeText}>Verificada</Text>
                      </View>
                    </View>
                    <Text style={[styles.previewTitle, { color: colors.text }]}>
                      {title || 'Título del puesto'}
                    </Text>
                  </View>
                </View>

                <View style={styles.chipsWrap}>
                  <View style={styles.greenBadge}>
                    <Text style={styles.greenBadgeText}>
                      {salaryMin} – {salaryMax} €
                    </Text>
                  </View>
                  <View style={[styles.slateBadge, { backgroundColor: colors.pillBg }]}>
                    <Text style={[styles.slateBadgeText, { color: colors.textSecondary }]}>
                      {modality}
                    </Text>
                  </View>
                  <View style={[styles.slateBadge, { backgroundColor: colors.pillBg }]}>
                    <Text style={[styles.slateBadgeText, { color: colors.textSecondary }]}>
                      {jornada}
                    </Text>
                  </View>
                </View>

                <View style={[styles.chipsWrap, { marginTop: 10 }]}>
                  {parsedTags.map((tag) => (
                    <View
                      key={tag}
                      style={[
                        styles.slateBadge,
                        { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
                      ]}
                    >
                      <Text style={[styles.slateBadgeText, { color: colors.textSecondary }]}>{tag}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>

            <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={styles.qualityHead}>
                <Text style={[styles.qualityTitle, { color: colors.text }]}>
                  Índice de Calidad de Oferta
                </Text>
                <View style={styles.greenBadge}>
                  <Text style={styles.greenBadgeText}>{qualityScore} / 100</Text>
                </View>
              </View>
              <View style={styles.checklist}>
                <Text style={[styles.checkItem, { color: colors.textSecondary }]}>
                  ✓ Banda salarial 100% transparente
                </Text>
                <Text style={[styles.checkItem, { color: colors.textSecondary }]}>
                  {antighosting ? '✓' : '○'} Sello 0% Ghosting &lt;24h activado
                </Text>
                <Text style={[styles.checkItem, { color: colors.textSecondary }]}>
                  ✓ {selectedProfiles.length} perfiles profesionales asociados
                </Text>
                <Text style={[styles.checkItem, { color: colors.textSecondary }]}>
                  ✓ Inscripción directa habilitada
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingVertical: 26, paddingHorizontal: 20, paddingBottom: 56 },
  pageContainer: { maxWidth: 1220, width: '100%', alignSelf: 'center' },
  headerRow: { gap: 14, marginBottom: 22 },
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
  headerBtns: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  outlineBtn: { borderWidth: 1, paddingHorizontal: 15, paddingVertical: 10, borderRadius: 10 },
  outlineBtnText: { fontSize: 13, fontWeight: '700' },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#2563eb',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
  },
  primaryBtnText: { color: '#ffffff', fontSize: 13, fontWeight: '700' },
  twoCol: { gap: 18 },
  twoColDesktop: { flexDirection: 'row', alignItems: 'flex-start', gap: 20 },
  rightCol: { gap: 16 },
  card: { borderRadius: 16, borderWidth: 1, padding: 20 },
  formGroup: { marginBottom: 16 },
  label: { fontSize: 11, fontWeight: '700', letterSpacing: 0.4, marginBottom: 7 },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 13,
    height: 42,
    fontSize: 13.5,
  },
  rowTwo: { flexDirection: 'row', gap: 12, flexWrap: 'wrap' },
  chipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  chipActive: { backgroundColor: '#eff6ff', borderColor: '#93c5fd' },
  chipText: { fontSize: 12, fontWeight: '600' },
  segmentRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  segBtn: { borderWidth: 1, borderRadius: 8, paddingHorizontal: 11, paddingVertical: 8 },
  segBtnActive: { backgroundColor: '#eff6ff', borderColor: '#2563eb' },
  segText: { fontSize: 12, fontWeight: '600' },
  antighostingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
    borderRadius: 12,
    padding: 14,
  },
  antiTitle: { fontSize: 13, fontWeight: '800', color: '#047857' },
  antiSub: { fontSize: 11.5, color: '#065f46', marginTop: 2 },
  previewHeading: { fontSize: 11, fontWeight: '800', letterSpacing: 0.5, marginBottom: 12 },
  previewBox: { borderRadius: 14, borderWidth: 1, padding: 16 },
  previewTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  previewLogo: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#dbeafe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewLogoText: { fontSize: 18, fontWeight: '800', color: '#2563eb' },
  previewCompanyRow: { flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 2 },
  previewCompany: { fontSize: 12.5, fontWeight: '600' },
  previewTitle: { fontSize: 15.5, fontWeight: '800' },
  blueBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  blueBadgeText: { fontSize: 10.5, fontWeight: '700', color: '#2563eb' },
  greenBadge: {
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 7,
  },
  greenBadgeText: { fontSize: 11, fontWeight: '700', color: '#047857' },
  slateBadge: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 7 },
  slateBadgeText: { fontSize: 11.5, fontWeight: '600' },
  qualityHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  qualityTitle: { fontSize: 15, fontWeight: '800' },
  checklist: { gap: 8 },
  checkItem: { fontSize: 12.5, fontWeight: '500' },
});
