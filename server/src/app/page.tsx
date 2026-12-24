export default function HomePage() {
  const endpoints = [
    'GET /api/health',
    'GET /api/jobs',
    'GET /api/public-jobs',
    'GET /api/courses',
    'GET /api/companies',
    'GET | POST /api/companies/[id]/reviews',
    'GET | PATCH /api/profile',
    'POST /api/profile/cv',
    'GET | POST /api/applications',
  ];

  return (
    <main style={{ maxWidth: 680, margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>GrowUpJob Backend API</h1>
      <p style={{ color: '#475569', marginBottom: '1.5rem' }}>
        Servidor Next.js (App Router) conectado a Supabase.
      </p>
      <section
        style={{
          backgroundColor: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: 12,
          padding: '1.25rem',
        }}
      >
        <h2 style={{ fontSize: '1rem', marginTop: 0 }}>Endpoints disponibles</h2>
        <ul style={{ lineHeight: 1.9, paddingLeft: '1.25rem', marginBottom: 0 }}>
          {endpoints.map((ep) => (
            <li key={ep}>
              <code>{ep}</code>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
