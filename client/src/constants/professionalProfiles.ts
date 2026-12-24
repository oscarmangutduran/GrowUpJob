export interface ProfessionalProfileOption {
  id: string;
  label: string;
  category: string;
  keywords: string[];
}

export interface ProfessionalProfileCategory {
  id: string;
  name: string;
  profiles: ProfessionalProfileOption[];
}

export const PROFILE_CATEGORIES: ProfessionalProfileCategory[] = [
  {
    id: 'tech',
    name: 'Informática & Tecnología',
    profiles: [
      {
        id: 'web',
        label: 'Desarrollador Web',
        category: 'Informática & Tecnología',
        keywords: ['full stack', 'frontend', 'backend', 'web', 'react', 'next.js', 'node.js', 'html', 'css', 'typescript', 'javascript'],
      },
      {
        id: 'apps',
        label: 'Desarrollador de Apps',
        category: 'Informática & Tecnología',
        keywords: ['app', 'apps', 'mobile', 'react native', 'flutter', 'ios', 'android', 'expo', 'swift', 'kotlin'],
      },
      {
        id: 'sysadmin',
        label: 'Administrador de Sistemas',
        category: 'Informática & Tecnología',
        keywords: ['administrador de sistemas', 'sistemas', 'sysadmin', 'linux', 'windows server', 'redes', 'vmware', 'active directory'],
      },
      {
        id: 'wordpress',
        label: 'Diseñador WordPress',
        category: 'Informática & Tecnología',
        keywords: ['wordpress', 'woocommerce', 'elementor', 'php', 'cms', 'shopify', 'prestashop'],
      },
      {
        id: 'devops',
        label: 'DevOps & Cloud',
        category: 'Informática & Tecnología',
        keywords: ['devops', 'cloud', 'aws', 'azure', 'gcp', 'kubernetes', 'docker', 'terraform', 'ci/cd'],
      },
      {
        id: 'data',
        label: 'Datos, BI & IA',
        category: 'Informática & Tecnología',
        keywords: ['data', 'datos', 'analyst', 'bi', 'python', 'sql', 'powerbi', 'machine learning', 'ia', 'ai'],
      },
      {
        id: 'security',
        label: 'Ciberseguridad',
        category: 'Informática & Tecnología',
        keywords: ['ciberseguridad', 'seguridad', 'soc', 'pentesting', 'siem', 'firewall', 'hacking ético'],
      },
      {
        id: 'qa',
        label: 'QA & Testing',
        category: 'Informática & Tecnología',
        keywords: ['qa', 'testing', 'tester', 'playwright', 'cypress', 'selenium', 'calidad'],
      },
      {
        id: 'helpdesk',
        label: 'Soporte Técnico / Helpdesk',
        category: 'Informática & Tecnología',
        keywords: ['soporte', 'helpdesk', 'microinformática', 'técnico informático', 'cau'],
      },
      {
        id: 'uiux',
        label: 'Diseño UI/UX & Producto',
        category: 'Informática & Tecnología',
        keywords: ['designer', 'ui/ux', 'ux', 'ui', 'figma', 'design systems', 'product designer'],
      },
    ],
  },
  {
    id: 'marketing',
    name: 'Diseño, Marketing & Comunicación',
    profiles: [
      {
        id: 'graphic',
        label: 'Diseño Gráfico & Multimedia',
        category: 'Diseño, Marketing & Comunicación',
        keywords: ['diseño gráfico', 'photoshop', 'illustrator', 'vídeo', 'multimedia', 'branding'],
      },
      {
        id: 'marketing',
        label: 'Marketing Digital & Growth',
        category: 'Diseño, Marketing & Comunicación',
        keywords: ['marketing', 'growth', 'saas', 'paid media', 'hubspot', 'crm', 'performance'],
      },
      {
        id: 'seosem',
        label: 'SEO / SEM & Paid Media',
        category: 'Diseño, Marketing & Comunicación',
        keywords: ['seo', 'sem', 'google ads', 'meta ads', 'tráfico', 'analítica web'],
      },
      {
        id: 'social',
        label: 'Community Manager & RRSS',
        category: 'Diseño, Marketing & Comunicación',
        keywords: ['community', 'redes sociales', 'social media', 'instagram', 'tiktok', 'contenido'],
      },
      {
        id: 'copywriting',
        label: 'Copywriting & Contenidos',
        category: 'Diseño, Marketing & Comunicación',
        keywords: ['copywriter', 'copywriting', 'redactor', 'contenidos', 'periodismo'],
      },
      {
        id: 'pr',
        label: 'Comunicación & RRPP',
        category: 'Diseño, Marketing & Comunicación',
        keywords: ['comunicación', 'prensa', 'eventos', 'relaciones públicas'],
      },
    ],
  },
  {
    id: 'admin',
    name: 'Administración, Finanzas & Legal',
    profiles: [
      {
        id: 'contabilidad',
        label: 'Administración & Contabilidad',
        category: 'Administración, Finanzas & Legal',
        keywords: ['administrativo', 'administración', 'contabilidad', 'contable', 'facturación', 'sap', 'erp'],
      },
      {
        id: 'finanzas',
        label: 'Finanzas, Banca & Auditoría',
        category: 'Administración, Finanzas & Legal',
        keywords: ['finanzas', 'financiero', 'banca', 'auditoría', 'controller', 'tesorería'],
      },
      {
        id: 'rrhh',
        label: 'Recursos Humanos & Selección',
        category: 'Administración, Finanzas & Legal',
        keywords: ['rrhh', 'recursos humanos', 'recruiter', 'selección', 'talento', 'nóminas'],
      },
      {
        id: 'fiscal',
        label: 'Asesoría Fiscal & Laboral',
        category: 'Administración, Finanzas & Legal',
        keywords: ['fiscal', 'laboral', 'asesor', 'gestoría', 'impuestos'],
      },
      {
        id: 'legal',
        label: 'Derecho & Compliance',
        category: 'Administración, Finanzas & Legal',
        keywords: ['abogado', 'jurídico', 'derecho', 'legal', 'compliance', 'rgpd'],
      },
      {
        id: 'consultoria',
        label: 'Consultoría de Negocio',
        category: 'Administración, Finanzas & Legal',
        keywords: ['consultor', 'consultoría', 'estrategia', 'project manager', 'pmo'],
      },
    ],
  },
  {
    id: 'sales',
    name: 'Ventas & Atención al Cliente',
    profiles: [
      {
        id: 'comercial',
        label: 'Comercial & Ventas B2B/B2C',
        category: 'Ventas & Atención al Cliente',
        keywords: ['comercial', 'ventas', 'sales', 'account executive', 'sdr', 'bdr', 'negocio'],
      },
      {
        id: 'customer_success',
        label: 'Account Manager / Customer Success',
        category: 'Ventas & Atención al Cliente',
        keywords: ['account manager', 'customer success', 'fidelización', 'cartera de clientes'],
      },
      {
        id: 'retail',
        label: 'Retail & Dependiente',
        category: 'Ventas & Atención al Cliente',
        keywords: ['retail', 'dependiente', 'tienda', 'encargado', 'visual merchandising'],
      },
      {
        id: 'support',
        label: 'Atención al Cliente',
        category: 'Ventas & Atención al Cliente',
        keywords: ['atención al cliente', 'call center', 'teleoperador', 'soporte cliente'],
      },
    ],
  },
  {
    id: 'engineering',
    name: 'Ingeniería, Industria & Construcción',
    profiles: [
      {
        id: 'industrial',
        label: 'Ingeniería Industrial & Mecánica',
        category: 'Ingeniería, Industria & Construcción',
        keywords: ['ingeniero industrial', 'mecánica', 'producción', 'cad', 'solidworks', 'calidad industrial'],
      },
      {
        id: 'electrica',
        label: 'Ingeniería Eléctrica & Electrónica',
        category: 'Ingeniería, Industria & Construcción',
        keywords: ['eléctrica', 'electrónica', 'automatización', 'plc', 'robótica'],
      },
      {
        id: 'arquitectura',
        label: 'Arquitectura & Urbanismo',
        category: 'Ingeniería, Industria & Construcción',
        keywords: ['arquitecto', 'arquitectura', 'bim', 'revit', 'autocad', 'urbanismo'],
      },
      {
        id: 'civil',
        label: 'Ingeniería Civil & Obra',
        category: 'Ingeniería, Industria & Construcción',
        keywords: ['obra', 'civil', 'construcción', 'jefe de obra', 'aparejador'],
      },
      {
        id: 'renovables',
        label: 'Energías Renovables & Medio Ambiente',
        category: 'Ingeniería, Industria & Construcción',
        keywords: ['renovables', 'fotovoltaica', 'eólica', 'sostenibilidad', 'medio ambiente', 'energía'],
      },
      {
        id: 'mantenimiento',
        label: 'Mantenimiento & Técnico',
        category: 'Ingeniería, Industria & Construcción',
        keywords: ['mantenimiento', 'electromecánico', 'instalador', 'climatización', 'frigorista'],
      },
    ],
  },
  {
    id: 'health',
    name: 'Sanidad & Salud',
    profiles: [
      {
        id: 'medicina',
        label: 'Medicina & Especialistas',
        category: 'Sanidad & Salud',
        keywords: ['médico', 'medicina', 'clínica', 'hospital', 'facultativo'],
      },
      {
        id: 'enfermeria',
        label: 'Enfermería & Auxiliar (TCAE)',
        category: 'Sanidad & Salud',
        keywords: ['enfermero', 'enfermería', 'tcae', 'auxiliar de enfermería', 'sanidad'],
      },
      {
        id: 'farmacia',
        label: 'Farmacia & Biotecnología',
        category: 'Sanidad & Salud',
        keywords: ['farmacia', 'farmacéutico', 'biotecnología', 'laboratorio', 'farma'],
      },
      {
        id: 'fisio',
        label: 'Fisioterapia & Rehabilitación',
        category: 'Sanidad & Salud',
        keywords: ['fisioterapeuta', 'fisioterapia', 'rehabilitación', 'podología'],
      },
      {
        id: 'psicologia',
        label: 'Psicología & Salud Mental',
        category: 'Sanidad & Salud',
        keywords: ['psicólogo', 'psicología', 'terapeuta', 'salud mental'],
      },
    ],
  },
  {
    id: 'education',
    name: 'Educación & Formación',
    profiles: [
      {
        id: 'docencia',
        label: 'Profesorado & Docencia',
        category: 'Educación & Formación',
        keywords: ['profesor', 'docente', 'maestro', 'educación', 'colegio', 'academia'],
      },
      {
        id: 'formador',
        label: 'Formador FP & Bootcamps',
        category: 'Educación & Formación',
        keywords: ['formador', 'bootcamp', 'mentor', 'instructor', 'e-learning'],
      },
      {
        id: 'pedagogia',
        label: 'Pedagogía & Orientación',
        category: 'Educación & Formación',
        keywords: ['pedagogo', 'orientador', 'psicopedagogía', 'educador social'],
      },
    ],
  },
  {
    id: 'logistics',
    name: 'Logística, Transporte & Hostelería',
    profiles: [
      {
        id: 'logistica',
        label: 'Logística & Supply Chain',
        category: 'Logística, Transporte & Hostelería',
        keywords: ['logística', 'almacén', 'supply chain', 'compras', 'operaciones', 'carretillero'],
      },
      {
        id: 'transporte',
        label: 'Transporte & Distribución',
        category: 'Logística, Transporte & Hostelería',
        keywords: ['conductor', 'repartidor', 'transporte', 'flota', 'tráfico'],
      },
      {
        id: 'hosteleria',
        label: 'Hostelería, Cocina & Sala',
        category: 'Logística, Transporte & Hostelería',
        keywords: ['cocinero', 'chef', 'camarero', 'hostelería', 'restaurante', 'sala'],
      },
      {
        id: 'turismo',
        label: 'Turismo & Recepción',
        category: 'Logística, Transporte & Hostelería',
        keywords: ['recepcionista', 'hotel', 'turismo', 'agencia de viajes'],
      },
    ],
  },
];

export const ALL_PROFESSIONAL_PROFILES: ProfessionalProfileOption[] = PROFILE_CATEGORIES.flatMap(
  (cat) => cat.profiles
);
