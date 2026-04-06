import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class BeneficiariesService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.beneficiary.create({ data });
  }

  async findAll() {
    return this.prisma.beneficiary.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }
}