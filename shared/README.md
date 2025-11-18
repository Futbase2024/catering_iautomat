# Shared Code

Este directorio contiene código compartido entre backend, frontend y mobile.

## Estructura

```
shared/
├── types/           # TypeScript types e interfaces compartidas
├── constants/       # Constantes compartidas
├── utils/          # Funciones utilitarias
└── validators/     # Schemas de validación compartidos
```

## Uso

### En el Backend
```typescript
import { UserRole } from '@shared/types';
```

### En el Frontend
```typescript
import { EventStatus } from '@shared/types';
```

## Convenciones

- Todas las interfaces deben usar el prefijo `I` (ej: `IUser`)
- Todos los tipos deben estar documentados con JSDoc
- Las constantes deben estar en UPPER_SNAKE_CASE
