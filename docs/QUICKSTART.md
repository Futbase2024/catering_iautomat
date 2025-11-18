# Guía de Inicio Rápido

Esta guía te ayudará a tener el ERP Catering iAutomat funcionando en tu máquina local en menos de 10 minutos.

## Opción 1: Inicio Rápido con Docker (Recomendado)

### Requisitos
- Docker y Docker Compose instalados
- Puerto 3000, 3001 y 5432 disponibles

### Pasos

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd catering_iautomat
   ```

2. **Iniciar todos los servicios**
   ```bash
   docker-compose up -d
   ```

3. **Verificar que todo está funcionando**
   ```bash
   docker-compose ps
   ```

4. **Acceder a la aplicación**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001/api
   - API Docs: http://localhost:3001/api/docs
   - pgAdmin: http://localhost:5050 (dev profile)

5. **Ver logs**
   ```bash
   docker-compose logs -f backend
   docker-compose logs -f frontend
   ```

### Detener servicios
```bash
docker-compose down
```

### Reiniciar desde cero
```bash
docker-compose down -v  # Elimina volúmenes
docker-compose up -d --build
```

## Opción 2: Instalación Manual

### Requisitos
- Node.js 18+ y npm
- PostgreSQL 14+
- Git

### Backend

1. **Instalar dependencias**
   ```bash
   cd backend
   npm install
   ```

2. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   ```
   Edita `.env` y configura:
   - `DATABASE_URL`: Tu conexión a PostgreSQL
   - `JWT_SECRET`: Una clave secreta segura
   - Otros parámetros según necesites

3. **Crear base de datos**
   ```bash
   # En PostgreSQL
   CREATE DATABASE catering_erp;
   ```

4. **Ejecutar migraciones**
   ```bash
   npx prisma migrate dev
   ```

5. **Generar cliente Prisma**
   ```bash
   npx prisma generate
   ```

6. **Opcional: Cargar datos de prueba**
   ```bash
   npx prisma db seed
   ```

7. **Iniciar servidor de desarrollo**
   ```bash
   npm run start:dev
   ```

El backend estará disponible en http://localhost:3001

### Frontend

En una nueva terminal:

1. **Instalar dependencias**
   ```bash
   cd frontend
   npm install
   ```

2. **Configurar variables de entorno**
   ```bash
   # Crear .env.local
   echo "REACT_APP_API_URL=http://localhost:3001/api" > .env.local
   ```

3. **Iniciar servidor de desarrollo**
   ```bash
   npm start
   ```

El frontend estará disponible en http://localhost:3000

## Opción 3: Desarrollo con npm workspaces

Desde la raíz del proyecto:

1. **Instalar todas las dependencias**
   ```bash
   npm run install:all
   ```

2. **Configurar backend**
   ```bash
   cd backend
   cp .env.example .env
   # Editar .env con tus configuraciones
   npx prisma migrate dev
   cd ..
   ```

3. **Iniciar todo en modo desarrollo**
   ```bash
   npm run dev
   ```

Esto iniciará backend y frontend simultáneamente.

## Verificación

### Backend Health Check
```bash
curl http://localhost:3001/api
```

Respuesta esperada:
```json
{
  "status": "ok",
  "timestamp": "2024-01-XX...",
  "uptime": 123.45,
  "environment": "development"
}
```

### Documentación de API
Visita http://localhost:3001/api/docs para ver la documentación interactiva de Swagger.

### Prisma Studio (GUI para la base de datos)
```bash
cd backend
npx prisma studio
```

Abre http://localhost:5555 para ver y editar datos.

## Credenciales por Defecto

Después de ejecutar el seed:

- **Admin**
  - Email: admin@catering.local
  - Password: admin123

- **Manager**
  - Email: manager@catering.local
  - Password: manager123

- **User**
  - Email: user@catering.local
  - Password: user123

⚠️ **IMPORTANTE**: Cambiar estas credenciales en producción.

## Solución de Problemas

### Error: "Port already in use"
```bash
# Encontrar proceso usando el puerto
lsof -i :3001
# Matar el proceso
kill -9 <PID>
```

### Error: "Cannot connect to PostgreSQL"
- Verifica que PostgreSQL esté corriendo
- Verifica las credenciales en `.env`
- Verifica que la base de datos exista

### Error: "Prisma Client not generated"
```bash
cd backend
npx prisma generate
```

### Error de migraciones
```bash
cd backend
npx prisma migrate reset  # ⚠️ Esto borrará todos los datos
npx prisma migrate dev
```

### Frontend no se conecta al backend
- Verifica que el backend esté corriendo
- Verifica la variable `REACT_APP_API_URL` en frontend
- Revisa la configuración de CORS en backend

### Docker: Contenedor falla al iniciar
```bash
# Ver logs detallados
docker-compose logs backend

# Reconstruir imagen
docker-compose build --no-cache backend
docker-compose up -d
```

## Siguiente Pasos

Una vez que todo está funcionando:

1. **Explora la documentación**
   - [Arquitectura del Sistema](./ARCHITECTURE.md)
   - [Guía de Contribución](../CONTRIBUTING.md)

2. **Revisa los módulos**
   - Cada módulo en `backend/src/modules/` tiene su propia lógica
   - Frontend organizado en `frontend/src/pages/`

3. **Empieza a desarrollar**
   - Crea una rama para tu feature
   - Implementa tu funcionalidad
   - Escribe tests
   - Crea un Pull Request

## Comandos Útiles

### Backend
```bash
npm run start:dev     # Desarrollo con hot reload
npm run start:debug   # Modo debug
npm run build         # Build para producción
npm test              # Tests unitarios
npm run test:e2e      # Tests end-to-end
npm run lint          # Linting
```

### Frontend
```bash
npm start             # Desarrollo
npm run build         # Build para producción
npm test              # Tests
npm run lint          # Linting
```

### Database
```bash
npx prisma studio           # GUI para base de datos
npx prisma migrate dev      # Crear migración
npx prisma migrate reset    # Reset database
npx prisma db seed          # Cargar datos de prueba
npx prisma generate         # Generar cliente
```

### Docker
```bash
docker-compose up -d              # Iniciar todo
docker-compose down               # Detener todo
docker-compose logs -f [service]  # Ver logs
docker-compose restart [service]  # Reiniciar servicio
docker-compose build [service]    # Reconstruir servicio
```

## Recursos Adicionales

- [Documentación NestJS](https://docs.nestjs.com)
- [Documentación Prisma](https://www.prisma.io/docs)
- [Documentación React](https://react.dev)
- [Documentación Material-UI](https://mui.com)

## Soporte

Si encuentras problemas:
1. Revisa esta guía completa
2. Busca en los issues de GitHub
3. Crea un nuevo issue con detalles del problema
