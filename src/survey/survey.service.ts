import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class SurveyService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.survey.create({
      data: {
        data,
      },
    });
  }

  async findAll() {
    return this.prisma.survey.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }
}