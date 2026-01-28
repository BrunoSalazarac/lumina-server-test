# 🏢 Inmobiliarias Backend - NestJS

Backend multi-tenant para gestión de múltiples sitios inmobiliarios.

## 🚀 Deploy en Railway

### Paso 1: Crear cuenta en Railway
1. Ve a [railway.app](https://railway.app)
2. Conecta tu GitHub

### Paso 2: Crear nuevo proyecto
1. Click en "New Project"
2. Selecciona "Deploy from GitHub repo"
3. Autoriza Railway en GitHub
4. Selecciona este repositorio

### Paso 3: Agregar PostgreSQL
1. Click en "+ New"
2. Selecciona "Database" → "PostgreSQL"
3. Railway automáticamente crea la variable `DATABASE_URL`

### Paso 4: Configurar variables de entorno
Railway automáticamente detecta:
- `DATABASE_URL` (desde PostgreSQL)
- `PORT` (Railway lo asigna)

### Paso 5: Ejecutar seed de datos
1. Ve a la pestaña "Data" del PostgreSQL
2. Click en "Query"
3. Copia y pega el contenido de `seed.sql`
4. Ejecuta

### Paso 6: Obtener URL del backend
Después del deploy, Railway te dará una URL como:
```
https://tu-app-production.up.railway.app
```

Usa esta URL en tu frontend Next.js.

## 🧪 Desarrollo Local

```bash
# Instalar dependencias
npm install

# Copiar .env.example a .env y configurar
cp .env.example .env

# Iniciar en modo desarrollo
npm run start:dev
```

## 📡 Endpoints

- `GET /sites/config?domain=uno.tudominio.com` - Obtener config por dominio
- `GET /sites` - Listar todos los sitios
- `GET /sites/:id` - Obtener sitio por ID
- `POST /sites` - Crear nuevo sitio
- `PUT /sites/:id` - Actualizar sitio

## 🔧 Estructura

```
src/
├── sites/
│   ├── entities/
│   │   └── site.entity.ts      # Modelo de base de datos
│   ├── sites.controller.ts     # Endpoints REST
│   ├── sites.service.ts        # Lógica de negocio
│   └── sites.module.ts         # Módulo
├── app.module.ts               # Configuración principal
└── main.ts                     # Entry point
```