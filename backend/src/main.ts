import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import helmet from 'helmet';
import * as compression from 'compression';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Security
  app.use(helmet());
  app.use(compression());

  // CORS
  app.enableCors({
    origin: process.env.CORS_ORIGINS?.split(',') || ['http://localhost:3000'],
    credentials: true,
  });

  // Global prefix
  app.setGlobalPrefix(process.env.API_PREFIX || 'api');

  // Validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Swagger documentation
  const config = new DocumentBuilder()
    .setTitle('ERP Catering iAutomat API')
    .setDescription('API completa para gestión de catering, eventos y colectividades')
    .setVersion('0.1.0')
    .addBearerAuth()
    .addTag('auth', 'Autenticación y autorización')
    .addTag('crm', 'CRM y gestión de clientes')
    .addTag('events', 'Gestión de eventos')
    .addTag('menus', 'Menús y platos')
    .addTag('inventory', 'Inventario y stock')
    .addTag('kitchen', 'Producción y cocina')
    .addTag('logistics', 'Logística y hojas de carga')
    .addTag('analytics', 'Análisis y reportes')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT || 3001;
  await app.listen(port);

  console.log(`
  ╔═══════════════════════════════════════════════════════════╗
  ║                                                           ║
  ║   🍽️  ERP Catering iAutomat API                          ║
  ║                                                           ║
  ║   Server is running on: http://localhost:${port}          ║
  ║   API Documentation: http://localhost:${port}/api/docs   ║
  ║                                                           ║
  ║   Environment: ${process.env.NODE_ENV || 'development'}                                ║
  ║                                                           ║
  ╚═══════════════════════════════════════════════════════════╝
  `);
}

bootstrap();
