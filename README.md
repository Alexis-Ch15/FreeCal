# Freelance Calc - Sprint 0 y Sprint 1

## Estructura

- `frontend/`: aplicación React + Vite
- `backend/`: API Node.js + Express + MongoDB

## Sprint 0

- Backend configurado con Express 5, CORS, variables de entorno y conexión a MongoDB.
- Frontend configurado con React + Vite, rutas, formularios y conexión por `VITE_BACKEND_URL`.
- Preparado para despliegue:
  - Base de datos: MongoDB Atlas (`MONGODB_URI`)
  - Backend: Railway (usa `PORT` y variables de entorno)
  - Frontend: Vercel (usa `VITE_BACKEND_URL`)

## Sprint 1

- Registro de usuarios: `POST /api/registro`
- Inicio de sesión con JWT: `POST /api/login`
- Solicitud de recuperación: `POST /api/recuperarpassword`
- Validación de token de recuperación: `GET /api/recuperarpassword/:token`
- Restablecer contraseña: `POST /api/nuevopassword/:token`
- Confirmación (ruta disponible): `GET /api/confirmar/:token`
- Visualizar perfil: `GET /perfil`
- Actualizar perfil: `GET /api/actualizarperfil/:id`

## Variables de entorno

### Backend (`backend/.env`)

Copiar desde `backend/.env.example`:

- `PORT`
- `MONGODB_URI`
- `JWT_SECRET`
- `FRONTEND_URL`
- `HOST_MAILTRAP`
- `PORT_MAILTRAP`
- `USER_MAILTRAP`
- `PASS_MAILTRAP`

### Frontend (`frontend/.env`)

Copiar desde `frontend/.env.example`:

- `VITE_BACKEND_URL` (ejemplo: `https://tu-backend.up.railway.app/api`)

## Ejecución local

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Despliegue

### MongoDB Atlas
1. Crear cluster/proyecto en MongoDB Atlas.
2. Crear usuario de base de datos y permitir acceso de red.
3. Obtener la cadena de conexión y asignarla a `MONGODB_URI` en Railway.

### Railway (backend)
1. Crear servicio desde la carpeta `backend`.
2. Configurar variables de entorno (`PORT` lo inyecta Railway, pero la app lo soporta).
3. Comando de inicio: `npm start`.
4. Verificar `GET /` y `GET /api/health`.

### Vercel (frontend)
1. Importar la carpeta `frontend`.
2. Configurar `VITE_BACKEND_URL` apuntando al backend público (`/api`).
3. Build command: `npm run build`.
4. Output: `dist`.

## Notas

- No se incluyen `.env` ni credenciales.
- El frontend y backend son independientes (cada uno con su `package.json`).
