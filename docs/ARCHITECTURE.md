# Arquitectura del Sistema

## Visión General

ERP Catering iAutomat está construido con una arquitectura moderna de microservicios modulares, separando claramente el backend, frontend y aplicación móvil.

## Arquitectura de Alto Nivel

```
┌─────────────────────────────────────────────────────────────┐
│                       Load Balancer                         │
└─────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┴───────────────┐
              │                               │
         ┌────▼─────┐                  ┌──────▼──────┐
         │ Frontend │                  │   Mobile    │
         │   (Web)  │                  │   (React    │
         │  React   │                  │   Native)   │
         └────┬─────┘                  └──────┬──────┘
              │                               │
              └───────────────┬───────────────┘
                              │
                    ┌─────────▼─────────┐
                    │    API Gateway    │
                    │    (NestJS)       │
                    └─────────┬─────────┘
                              │
              ┌───────────────┴───────────────────┐
              │                                   │
         ┌────▼─────┐                      ┌──────▼──────┐
         │ Backend  │                      │    Redis    │
         │ Services │                      │   Cache     │
         │ (NestJS) │                      └─────────────┘
         └────┬─────┘
              │
         ┌────▼─────┐
         │PostgreSQL│
         │ Database │
         └──────────┘
```

## Backend (NestJS)

### Estructura Modular

El backend está organizado en módulos funcionales independientes:

#### 1. **Auth Module** - Autenticación y Autorización
- JWT-based authentication
- Role-based access control (RBAC)
- Password hashing con bcrypt
- Session management

#### 2. **CRM Module** - Gestión de Clientes
- Clientes y contactos
- Pipeline de ventas
- Seguimiento de oportunidades
- Gestión de presupuestos

#### 3. **Events Module** - Gestión de Eventos
- Crear y gestionar eventos
- Calendario de eventos
- Asignación de espacios
- Gestión de personal

#### 4. **Menus Module** - Menús y Recetas
- Catálogo de platos
- Escandallos y costes
- Información nutricional
- Gestión de alérgenos

#### 5. **Inventory Module** - Inventario
- Control de stock
- Trazabilidad por lotes
- Gestión de caducidades
- Reposición automática

#### 6. **Kitchen Module** - Producción
- Órdenes de producción
- Previsión de necesidades
- Control de preparaciones

#### 7. **Logistics Module** - Logística
- Gestión de equipamiento
- Hojas de carga
- Seguimiento de entregas

#### 8. **Analytics Module** - Análisis
- Dashboards
- Reportes personalizados
- Análisis de costes
- KPIs del negocio

### Capas de la Aplicación

```
┌─────────────────────────────────────┐
│         Controllers                 │  ← HTTP Requests
├─────────────────────────────────────┤
│         Services                    │  ← Business Logic
├─────────────────────────────────────┤
│         Repositories                │  ← Data Access
├─────────────────────────────────────┤
│         Prisma ORM                  │  ← Database
└─────────────────────────────────────┘
```

### Principios de Diseño

1. **Separation of Concerns**: Cada módulo tiene una responsabilidad clara
2. **Dependency Injection**: Uso de DI para facilitar testing
3. **Single Responsibility**: Cada clase tiene una única razón para cambiar
4. **Open/Closed**: Abierto a extensión, cerrado a modificación
5. **Interface Segregation**: Interfaces específicas y pequeñas

## Base de Datos (PostgreSQL)

### Modelo de Datos

El schema está diseñado siguiendo principios de normalización:

**Entidades Principales:**
- Users (Usuarios del sistema)
- Clients (Clientes)
- Events (Eventos/Actos)
- Menus & Dishes (Menús y Platos)
- Ingredients (Ingredientes)
- Equipment (Equipamiento)
- Invoices (Facturas)

**Relaciones Clave:**
- Event → Client (Many-to-One)
- Event → EventMenu → Menu (Many-to-Many)
- Dish → DishIngredient → Ingredient (Many-to-Many)
- Event → EventStaff → User (Many-to-Many)

### Estrategia de Migración

Usamos Prisma Migrate para gestionar el schema:
```bash
npx prisma migrate dev    # Desarrollo
npx prisma migrate deploy # Producción
```

## Frontend (React)

### Arquitectura de Componentes

```
App
├── Layout
│   ├── Sidebar
│   ├── Header
│   └── Content
├── Pages
│   ├── Dashboard
│   ├── CRM
│   ├── Events
│   └── ...
└── Components
    ├── Common
    └── Features
```

### Gestión de Estado

- **Redux Toolkit**: Estado global de la aplicación
- **React Query**: Cache de datos del servidor
- **Local State**: Estado de componentes individuales

### Routing

React Router v6 con rutas anidadas:
```
/ → MainLayout
  ├── /dashboard
  ├── /crm
  │   ├── /clients
  │   └── /contacts
  ├── /events
  └── ...
```

## Seguridad

### Autenticación
- JWT tokens con refresh tokens
- HttpOnly cookies para tokens
- Password hashing con bcrypt (10 rounds)

### Autorización
- Role-based access control (RBAC)
- Guards en NestJS para proteger rutas
- Permisos granulares por módulo

### Validación
- class-validator en backend
- Yup en frontend
- Sanitización de inputs

### Protección
- Helmet.js para headers de seguridad
- Rate limiting
- CORS configurado
- SQL Injection protegido por Prisma

## Escalabilidad

### Horizontal
- Backend stateless (puede escalarse añadiendo instancias)
- Redis para sesiones compartidas
- Load balancing con Nginx

### Vertical
- Optimización de queries con índices
- Caching con Redis
- Lazy loading en frontend
- Paginación en listados

### Database
- Índices en columnas frecuentemente consultadas
- Materialized views para reportes
- Particionamiento de tablas grandes
- Connection pooling

## Monitoreo y Logging

### Logging
- Winston para logging estructurado
- Niveles: error, warn, info, debug
- Rotación de logs

### Métricas
- Response times
- Error rates
- Database query performance
- Memory y CPU usage

### Alertas
- Errores críticos
- Performance degradation
- Disk space
- Database connections

## Deployment

### Desarrollo
```bash
docker-compose up -d
```

### Producción
1. Build de imágenes Docker
2. Push a registry
3. Deploy en Kubernetes/AWS ECS
4. Ejecutar migraciones
5. Health checks

### CI/CD Pipeline
```
GitHub → GitHub Actions → Build → Test → Deploy
```

## Tecnologías Utilizadas

### Backend
- **Framework**: NestJS 10.x
- **Language**: TypeScript 5.x
- **ORM**: Prisma 5.x
- **Database**: PostgreSQL 15.x
- **Cache**: Redis 7.x
- **Validation**: class-validator
- **Auth**: Passport.js + JWT

### Frontend
- **Framework**: React 18.x
- **Language**: TypeScript 5.x
- **UI Library**: Material-UI 5.x
- **State**: Redux Toolkit
- **Routing**: React Router 6.x
- **Forms**: React Hook Form
- **HTTP Client**: Axios

### DevOps
- **Containerization**: Docker
- **Orchestration**: Docker Compose / Kubernetes
- **CI/CD**: GitHub Actions
- **Monitoring**: Prometheus + Grafana (futuro)

## Próximos Pasos

1. Implementar WebSockets para notificaciones en tiempo real
2. Agregar microservicio de reportes con Python
3. Implementar event sourcing para auditoría
4. Agregar búsqueda full-text con Elasticsearch
5. Implementar cache distribuido con Redis Cluster
