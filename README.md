# GrowUpJob

Aplicación para búsqueda de empleo con arquitectura separada en **frontend (`client/`)** y **backend (`server/`)**.

## Comandos para levantar el proyecto

Abre **dos terminales** desde la raíz del proyecto (`GrowUpJob`):

### Terminal 1 — Levantar el Backend (`server/`)
```bash
cd server
npm install
npm run dev
```
El backend quedará activo en `http://localhost:3000` (API en `http://localhost:3000/api`, healthcheck en `http://localhost:3000/api/health`).

### Terminal 2 — Levantar el Frontend (`client/`)
```bash
cd client
npm install
npm run start
```
También puedes abrirlo directamente en una plataforma específica:
```bash
npm run web      # Abrir en el navegador
npm run android  # Abrir en emulador Android
npm run ios      # Abrir en simulador iOS (macOS)
```

> **Nota (Windows PowerShell):** Si PowerShell muestra un error de política de ejecución al usar `npm`, usa `npm.cmd` en su lugar (por ejemplo, `npm.cmd run dev` y `npm.cmd run start`).

### Levantar todo con Docker Compose
```bash
docker compose up --build
```
- **Backend (`server/`):** `http://localhost:3000/api`
- **Frontend Web (`client/`):** `http://localhost:8081`

Para detener y eliminar los contenedores:
```bash
docker compose down
```

---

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
