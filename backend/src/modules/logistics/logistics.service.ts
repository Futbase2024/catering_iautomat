import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class LogisticsService {
  constructor(private prisma: PrismaService) {}
}
