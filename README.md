# Auth System

Sistema de autenticación base construido con **Next.js 16**, pensado como **template reutilizable** para iniciar cualquier proyecto que necesite autenticación sin partir de cero.

El objetivo es simple: clonar, configurar, y arrancar con login, registro, rutas protegidas y panel de administración ya funcionando.

## Features

- Registro de usuarios con validación de fortaleza de contraseña
- Inicio de sesión con manejo de sesión via JWT + httpOnly cookies
- Rutas protegidas (solo usuarios autenticados)
- Rutas de administración (solo usuarios con rol admin)
- Refresco automático de token JWT en cada navegación
- Medidor de fortaleza de contraseña en tiempo real
- Headers de seguridad (CSP, HSTS, X-Frame-Options, etc.)
- UI preparada para OAuth (Google, GitHub)
- Diseño responsive con Tailwind CSS v4
- Notificaciones toast con Sonner

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Next.js 16 (App Router) |
| Lenguaje | TypeScript |
| Autenticación | JWT (jsonwebtoken) + cookies httpOnly |
| Validación | Zod v4 |
| Estilos | Tailwind CSS v4 |
| UI/UX | Componentes propios + Sonner |
| Iconos | Lucide-style (propios) |

## Estructura del proyecto

```
├── actions/          # Server Actions (login, register)
├── app/              # App Router (rutas y layouts)
│   ├── (admin)/      # Panel de administración
│   ├── (protected)/  # Rutas para usuarios autenticados
│   └── (public)/     # Landing, login, registro
├── components/       # Componentes React
│   ├── auth/         # Formularios de login y registro
│   ├── ui/           # Componentes reutilizables
│   └── Icons/        # Iconos SVG del sistema
├── hooks/            # Hooks del lado cliente
├── lib/              # Utilidades del servidor (auth, JWT)
├── types/            # Definiciones de TypeScript
└── validations/      # Schemas de Zod
```

## Rutas

| Ruta | Acceso | Descripción |
|---|---|---|
| `/` | Público | Landing page |
| `/login` | Público | Inicio de sesión |
| `/register` | Público | Registro de usuario |
| `/dashboard` | Autenticado | Panel del usuario |
| `/admin` | Admin | Panel de administración |

## Cómo usar este template

### 1. Clonar e instalar

```bash
npm install
```

### 2. Variables de entorno

Copiar `.env.example` a `.env` y completar:

```bash
cp .env.example .env
```

| Variable | Requerida | Default | Descripción |
|---|---|---|---|
| `JWT_SECRET` | Sí | — | Clave secreta para firmar tokens JWT |
| `HOST` | No | `localhost` | Dominio para las cookies |
| `NEXT_PUBLIC_API_URL` | No | `http://localhost:8000` | URL base para OAuth externo |
| `NODE_ENV` | No | `development` | Entorno de la aplicación |

### 3. Agregar base de datos

Actualmente la autenticación es completamente frontend (stubs en `lib/auth.ts`). Para usarlo en producción:

1. Agregar tu base de datos (SQLite, PostgreSQL, MongoDB, etc.)
2. Implementar `registerService` — guardar usuario con password hasheado (bcrypt/argon2)
3. Implementar `loginService` — verificar credenciales contra la DB
4. Configurar refresh token rotation real si es necesario

### 4. Desarrollo

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Seguridad

- Tokens JWT almacenados en cookies **httpOnly, secure, sameSite**
- **X-Frame-Options: DENY** — prevención de clickjacking
- **Strict-Transport-Security** — fuerza HTTPS
- **Permissions-Policy** — restringe features del navegador
- Validación de contraseña del lado cliente
- Rutas protegidas redirigen a `/login` si no hay sesión

## Personalización

Para usar este template en tu proyecto:

1. Cambiar `MyApp` en `components/Navbar.tsx` por el nombre de tu app
2. Personalizar la landing page en `app/(public)/page.tsx`
3. Agregar nuevas rutas protegidas dentro de `app/(protected)/`
4. Agregar schemas de validación en `validations/`
5. Reemplazar iconos no utilizados o agregar nuevos en `components/Icons/`

## Licencia

MIT — usalo como quieras.
