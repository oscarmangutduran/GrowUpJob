# GrowUpJob

Aplicación para búsqueda de empleo con arquitectura separada en **frontend (`client/`)** y **backend (`server/`)**.

## Estructura del Proyecto

- **`client/`**: Frontend móvil y web en **React Native + Expo + TypeScript**.
- **`server/`**: Backend API REST en **Next.js (App Router) + TypeScript**, conectado a **Supabase (PostgreSQL + Auth + Storage)**.

---

## Guía de Inicio Rápido

### 1. Backend (`server/` — Next.js API + Supabase)

1. Navega al directorio del servidor:
   ```bash
   cd server
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Configura las variables de entorno en `server/.env.local` (puedes copiar `server/.env.example`):
   ```env
   SUPABASE_URL=https://tu-proyecto.supabase.co
   SUPABASE_ANON_KEY=tu-anon-key
   CORS_ORIGIN=*
   ```
4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   *La API estará disponible en `http://localhost:3000/api` (por ejemplo `http://localhost:3000/api/health`).*

---

### 2. Frontend (`client/` — React Native + Expo)

1. Abre otra terminal independiente y navega al directorio del cliente:
   ```bash
   cd client
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Verifica que `client/.env` incluya la URL del backend:
   ```env
   EXPO_PUBLIC_API_URL=http://localhost:3000/api
   ```
   *(Si pruebas en un teléfono físico, sustituye `localhost` por la IP local de tu equipo, por ejemplo `http://192.168.1.X:3000/api`.)*
4. Inicia el servidor de desarrollo de Metro/Expo:
   ```bash
   npm run start
   ```
5. Para visualizar y probar la aplicación:
   * **En tu teléfono físico**: Descarga la app **Expo Go** y escanea el código QR.
   * **En un emulador**: Presiona `a` (Android) o `i` (iOS en macOS).
   * **En la web**: Presiona `w` para abrir en el navegador.
