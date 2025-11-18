# ERP Catering iAutomat

Sistema ERP completo para la gestión integral de empresas de catering, eventos y colectividades.

## Características Principales

### 🤝 CRM y Gestión Comercial
- CRM comercial con agenda integrada
- Sincronización móvil
- Gestión de clientes y oportunidades
- Seguimiento de presupuestos

### 📅 Gestión de Eventos
- Gestión completa de eventos y actos
- Planning diario y mensual de ocupación
- Calendario de fincas y salones
- Coordinación de servicios

### 👥 Recursos Humanos y Materiales
- Planificación y asignación de personal
- Control de disponibilidad de material
- Gestión de menaje y mobiliario
- Hojas de carga automatizadas

### 🍽️ Gestión de Cocina
- Definición de menús y escandallos
- Previsión de producción
- Control de necesidades de materias primas
- Gestión de preparaciones

### 📦 Inventario y Trazabilidad
- Control de stock en tiempo real
- Reposición automática
- Trazabilidad por lotes y caducidades
- Información de alérgenos
- Control de mermas y deterioros

### 💰 Análisis Financiero
- Análisis de costes por evento
- Cálculo de beneficios
- Reportes financieros
- Control de rentabilidad

### 🏢 Módulos Opcionales
- Gestión de colectividades
- Integración con restaurantes
- Punto de venta (TPV)

## Stack Tecnológico

### Backend
- **Framework**: NestJS (Node.js + TypeScript)
- **Base de datos**: PostgreSQL
- **ORM**: Prisma
- **Autenticación**: JWT + Passport
- **API**: RESTful + GraphQL (Apollo)
- **Validación**: class-validator
- **Documentación**: Swagger/OpenAPI

### Frontend Web
- **Framework**: React 18+ con TypeScript
- **UI Library**: Material-UI (MUI) / Ant Design
- **Estado**: Redux Toolkit / Zustand
- **Routing**: React Router v6
- **Formularios**: React Hook Form + Yup
- **Gráficos**: Chart.js / Recharts
- **Calendario**: FullCalendar

### Mobile
- **Framework**: React Native + TypeScript
- **UI**: React Native Paper
- **Navegación**: React Navigation
- **Estado**: Redux Toolkit

### DevOps
- **Contenedores**: Docker + Docker Compose
- **CI/CD**: GitHub Actions
- **Testing**: Jest + Supertest (backend), React Testing Library (frontend)
- **Linting**: ESLint + Prettier

## Arquitectura del Sistema

```
catering-erp/
├── backend/                 # API Backend (NestJS)
│   ├── src/
│   │   ├── modules/        # Módulos funcionales
│   │   │   ├── auth/       # Autenticación y autorización
│   │   │   ├── crm/        # CRM y gestión comercial
│   │   │   ├── events/     # Gestión de eventos
│   │   │   ├── resources/  # Recursos (personal y material)
│   │   │   ├── menus/      # Menús y escandallos
│   │   │   ├── inventory/  # Inventario y stock
│   │   │   ├── kitchen/    # Producción y cocina
│   │   │   ├── logistics/  # Logística y hojas de carga
│   │   │   ├── analytics/  # Análisis y reportes
│   │   │   ├── collectivities/  # Colectividades
│   │   │   └── restaurants/     # Restaurantes
│   │   ├── common/         # Código compartido
│   │   ├── config/         # Configuración
│   │   └── database/       # Configuración DB
│   └── prisma/             # Schemas y migraciones
│
├── frontend/               # Aplicación Web (React)
│   ├── src/
│   │   ├── components/     # Componentes reutilizables
│   │   ├── pages/          # Páginas principales
│   │   ├── features/       # Features por módulo
│   │   ├── services/       # Servicios API
│   │   ├── store/          # Estado global
│   │   └── utils/          # Utilidades
│
├── mobile/                 # Aplicación Móvil (React Native)
│   ├── src/
│   │   ├── screens/
│   │   ├── components/
│   │   ├── navigation/
│   │   └── services/
│
├── shared/                 # Código compartido entre proyectos
│   ├── types/              # TypeScript types/interfaces
│   ├── constants/          # Constantes
│   └── utils/              # Utilidades compartidas
│
└── docs/                   # Documentación del proyecto
```

## Instalación y Configuración

### Requisitos Previos
- Node.js 18+ y npm/yarn
- PostgreSQL 14+
- Docker y Docker Compose (opcional)

### Instalación Rápida con Docker

```bash
# Clonar el repositorio
git clone <repository-url>
cd catering_iautomat

# Iniciar servicios con Docker Compose
docker-compose up -d

# El sistema estará disponible en:
# - Frontend: http://localhost:3000
# - Backend API: http://localhost:3001
# - API Docs: http://localhost:3001/api/docs
```

### Instalación Manual

```bash
# Instalar dependencias del backend
cd backend
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales

# Ejecutar migraciones
npx prisma migrate dev

# Iniciar backend
npm run start:dev

# En otra terminal, instalar frontend
cd ../frontend
npm install
npm start
```

## Módulos del Sistema

### 1. CRM (Customer Relationship Management)
- Gestión de clientes y contactos
- Pipeline de ventas
- Agenda y citas
- Seguimiento de presupuestos
- Sincronización móvil

### 2. Events (Gestión de Eventos)
- Creación y gestión de eventos
- Calendario de eventos
- Asignación de espacios (fincas/salones)
- Control de ocupación
- Gestión de servicios por evento

### 3. Resources (Recursos)
- **Personal**: Planificación de turnos, asignación a eventos
- **Material**: Inventario de menaje, mobiliario, equipamiento
- Planning de disponibilidad
- Control de mantenimiento

### 4. Menus (Menús y Escandallos)
- Catálogo de platos
- Recetas y escandallos
- Cálculo de costes por plato
- Información nutricional y alérgenos
- Composición de menús

### 5. Inventory (Inventario)
- Gestión de almacenes
- Control de stock
- Trazabilidad por lotes
- Control de caducidades
- Reposición automática
- Partes de consumo y mermas

### 6. Kitchen (Cocina y Producción)
- Previsión de producción
- Necesidades de materias primas
- Orden de producción
- Control de preparaciones
- Etiquetado y trazabilidad

### 7. Logistics (Logística)
- Hojas de carga
- Gestión de entregas
- Control de menaje y mobiliario
- Checklist de montaje
- Seguimiento de devoluciones

### 8. Analytics (Análisis)
- Análisis de costes por evento
- Cálculo de rentabilidad
- Dashboards ejecutivos
- Reportes personalizados
- KPIs del negocio

### 9. Collectivities (Colectividades) *Opcional*
- Gestión de contratos de colectividades
- Menús cíclicos
- Control de comensales
- Facturación recurrente

### 10. Restaurants (Restaurantes) *Opcional*
- Integración con TPV
- Gestión de mesas
- Comandas
- Sincronización de stock

## Roadmap de Desarrollo

### Fase 1: Fundación (Semanas 1-4)
- [x] Configuración inicial del proyecto
- [ ] Autenticación y autorización
- [ ] Modelos de datos base
- [ ] API base de cada módulo
- [ ] Interfaz base del frontend

### Fase 2: Módulos Core (Semanas 5-12)
- [ ] CRM completo
- [ ] Gestión de eventos
- [ ] Planning de recursos
- [ ] Inventario básico

### Fase 3: Cocina y Producción (Semanas 13-18)
- [ ] Menús y escandallos
- [ ] Previsión de cocina
- [ ] Trazabilidad
- [ ] Hojas de carga

### Fase 4: Análisis y Optimización (Semanas 19-22)
- [ ] Analytics y reportes
- [ ] Optimización de rendimiento
- [ ] Testing completo
- [ ] Documentación

### Fase 5: Módulos Opcionales (Semanas 23-26)
- [ ] Módulo de colectividades
- [ ] Integración restaurantes
- [ ] App móvil completa

## Contribución

Por favor, revisa [CONTRIBUTING.md](./CONTRIBUTING.md) para detalles sobre nuestro código de conducta y el proceso para enviar pull requests.

## Licencia

Este proyecto es privado y confidencial. Todos los derechos reservados.

## Contacto

Para más información, contactar con el equipo de desarrollo.
