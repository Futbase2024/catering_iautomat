# Guía de Contribución

Gracias por tu interés en contribuir al ERP Catering iAutomat. Esta guía te ayudará a entender cómo trabajar en el proyecto.

## Estructura del Proyecto

```
catering_iautomat/
├── backend/          # API Backend (NestJS + Prisma)
├── frontend/         # Aplicación Web (React + TypeScript)
├── mobile/           # Aplicación Móvil (React Native)
├── shared/           # Código compartido
└── docs/             # Documentación
```

## Configuración del Entorno de Desarrollo

### Requisitos Previos

- Node.js 18+
- npm o yarn
- PostgreSQL 14+
- Docker y Docker Compose (opcional)

### Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd catering_iautomat
   ```

2. **Opción A: Usando Docker (Recomendado)**
   ```bash
   docker-compose up -d
   ```

3. **Opción B: Instalación Manual**
   ```bash
   # Instalar dependencias
   npm run install:all

   # Configurar variables de entorno
   cp backend/.env.example backend/.env
   # Editar backend/.env con tus credenciales

   # Ejecutar migraciones
   cd backend
   npx prisma migrate dev
   npx prisma db seed

   # Iniciar desarrollo
   cd ..
   npm run dev
   ```

## Flujo de Trabajo

### 1. Crear una rama

```bash
git checkout -b feature/nombre-de-la-feature
# o
git checkout -b fix/descripcion-del-bug
```

### 2. Hacer cambios

- Escribe código limpio y bien documentado
- Sigue las convenciones de código del proyecto
- Escribe tests para nuevas funcionalidades

### 3. Commit

Usamos [Conventional Commits](https://www.conventionalcommits.org/):

```bash
git commit -m "feat: agregar módulo de gestión de eventos"
git commit -m "fix: corregir cálculo de costes en escandallos"
git commit -m "docs: actualizar documentación de API"
```

Tipos de commit:
- `feat`: Nueva funcionalidad
- `fix`: Corrección de bug
- `docs`: Cambios en documentación
- `style`: Cambios de formato (sin afectar código)
- `refactor`: Refactorización de código
- `test`: Agregar o modificar tests
- `chore`: Tareas de mantenimiento

### 4. Push y Pull Request

```bash
git push origin feature/nombre-de-la-feature
```

Luego crea un Pull Request en GitHub con:
- Descripción clara de los cambios
- Referencias a issues relacionados
- Screenshots si aplica

## Estándares de Código

### Backend (NestJS)

- Usar TypeScript estricto
- Seguir principios SOLID
- Documentar endpoints con Swagger
- Escribir tests unitarios y e2e
- Usar Prisma para interacciones con BD

### Frontend (React)

- Usar TypeScript
- Componentes funcionales con Hooks
- Separar lógica de presentación
- Usar Material-UI para UI
- Mantener componentes pequeños y reutilizables

### Nombres

- **Archivos**: kebab-case (ej: `user-profile.tsx`)
- **Componentes**: PascalCase (ej: `UserProfile`)
- **Funciones/Variables**: camelCase (ej: `getUserProfile`)
- **Constantes**: UPPER_SNAKE_CASE (ej: `MAX_FILE_SIZE`)
- **Interfaces/Types**: PascalCase con prefijo I (ej: `IUserProfile`)

## Base de Datos

### Crear una migración

```bash
cd backend
npx prisma migrate dev --name descripcion_de_la_migracion
```

### Actualizar el schema

1. Editar `backend/prisma/schema.prisma`
2. Ejecutar `npx prisma migrate dev`
3. Actualizar tipos TypeScript si es necesario

## Testing

### Backend

```bash
cd backend
npm test                # Tests unitarios
npm run test:e2e       # Tests end-to-end
npm run test:cov       # Cobertura
```

### Frontend

```bash
cd frontend
npm test
npm run test:coverage
```

## Documentación

- Documentar funciones complejas con JSDoc
- Actualizar README.md si cambias funcionalidad principal
- Documentar endpoints en Swagger
- Mantener docs/ actualizado

## Debugging

### Backend

```bash
cd backend
npm run start:debug
```

Luego conecta tu debugger en el puerto 9229

### Frontend

Usa React DevTools y Redux DevTools

### Base de Datos

```bash
cd backend
npx prisma studio
```

Abre Prisma Studio en http://localhost:5555

## Recursos

- [NestJS Documentation](https://docs.nestjs.com)
- [Prisma Documentation](https://www.prisma.io/docs)
- [React Documentation](https://react.dev)
- [Material-UI Documentation](https://mui.com)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## Preguntas

Si tienes preguntas, abre un issue en GitHub o contacta al equipo de desarrollo.
