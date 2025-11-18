import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
    };
  }

  getVersion() {
    return {
      version: '0.1.0',
      name: 'ERP Catering iAutomat API',
      description: 'Sistema ERP completo para catering, eventos y colectividades',
    };
  }
}
