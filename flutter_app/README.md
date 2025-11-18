# Flutter App - ERP Catering iAutomat

Aplicación móvil y web del ERP Catering iAutomat desarrollada con Flutter.

## Características

- **Multiplataforma**: Android, iOS, Web y Desktop
- **Clean Architecture**: Separación clara de capas
- **State Management**: Riverpod para gestión de estado
- **Routing**: GoRouter para navegación declarativa
- **UI moderna**: Material Design 3
- **Responsive**: Adaptable a cualquier tamaño de pantalla

## Estructura del Proyecto

```
lib/
├── core/
│   ├── constants/      # Constantes de la aplicación
│   ├── network/        # Cliente HTTP y configuración de API
│   ├── utils/          # Funciones utilitarias
│   ├── theme/          # Temas y estilos
│   ├── router/         # Configuración de rutas
│   └── layout/         # Layouts compartidos
├── data/
│   ├── models/         # Modelos de datos
│   ├── repositories/   # Implementaciones de repositorios
│   └── datasources/    # Fuentes de datos (API, local)
├── domain/
│   ├── entities/       # Entidades del dominio
│   ├── repositories/   # Contratos de repositorios
│   └── usecases/       # Casos de uso
└── presentation/
    ├── pages/          # Páginas de la aplicación
    ├── widgets/        # Widgets reutilizables
    └── providers/      # Providers de Riverpod
```

## Requisitos

- Flutter SDK 3.2.0 o superior
- Dart SDK 3.2.0 o superior

## Instalación

1. **Instalar Flutter** (si no lo tienes):
   - Descarga desde https://flutter.dev/docs/get-started/install
   - Agrega Flutter al PATH

2. **Verificar instalación**:
   ```bash
   flutter doctor
   ```

3. **Instalar dependencias**:
   ```bash
   cd flutter_app
   flutter pub get
   ```

4. **Generar código** (modelos, providers):
   ```bash
   flutter pub run build_runner build --delete-conflicting-outputs
   ```

## Ejecución

### Web
```bash
flutter run -d chrome
```

### Android
```bash
flutter run -d android
```

### iOS
```bash
flutter run -d ios
```

### Desktop (Windows/Linux/macOS)
```bash
flutter run -d windows  # o linux, macos
```

## Desarrollo

### Estructura de Módulos

Cada módulo sigue la Clean Architecture:

```
módulo/
├── data/
│   ├── models/
│   ├── repositories/
│   └── datasources/
├── domain/
│   ├── entities/
│   ├── repositories/
│   └── usecases/
└── presentation/
    ├── pages/
    ├── widgets/
    └── providers/
```

### Generación de Código

Para generar código de modelos Freezed y JSON:
```bash
flutter pub run build_runner watch
```

### Testing

```bash
# Tests unitarios
flutter test

# Tests con cobertura
flutter test --coverage

# Ver reporte de cobertura
genhtml coverage/lcov.info -o coverage/html
open coverage/html/index.html
```

### Linting

```bash
flutter analyze
```

### Formateo de Código

```bash
flutter format lib/
```

## Configuración del API

Edita `lib/core/network/api_config.dart` para configurar la URL del backend:

```dart
class ApiConfig {
  static const String baseUrl = 'http://localhost:3001/api';
}
```

## Build para Producción

### Android APK
```bash
flutter build apk --release
```

### Android App Bundle
```bash
flutter build appbundle --release
```

### iOS
```bash
flutter build ios --release
```

### Web
```bash
flutter build web --release
```

## Dependencias Principales

- **flutter_riverpod**: State management
- **go_router**: Routing
- **dio**: HTTP client
- **retrofit**: Type-safe API client
- **freezed**: Code generation para modelos
- **hive**: Local storage
- **fl_chart**: Gráficos y charts
- **syncfusion_flutter**: Componentes avanzados (calendarios, charts)

## Módulos de la Aplicación

1. **Auth**: Autenticación y autorización
2. **Dashboard**: Panel principal con estadísticas
3. **CRM**: Gestión de clientes y contactos
4. **Events**: Gestión de eventos y actos
5. **Menus**: Menús, platos y recetas
6. **Inventory**: Control de inventario y stock
7. **Kitchen**: Producción y órdenes de cocina
8. **Logistics**: Logística y hojas de carga
9. **Analytics**: Análisis y reportes

## Guías de Estilo

- Usar `const` siempre que sea posible
- Preferir composición sobre herencia
- Widgets pequeños y reutilizables
- Trailing commas para mejor formateo
- Comentarios para lógica compleja

## Recursos

- [Documentación Flutter](https://flutter.dev/docs)
- [Riverpod](https://riverpod.dev)
- [GoRouter](https://pub.dev/packages/go_router)
- [Dio](https://pub.dev/packages/dio)
- [Freezed](https://pub.dev/packages/freezed)
