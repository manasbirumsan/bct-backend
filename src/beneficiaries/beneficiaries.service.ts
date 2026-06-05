import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class BeneficiariesService {
  constructor(private prisma: PrismaService) {}

  private mapDto(dto: any) {
    return {
      consent: dto?.baseline_info?.consent ?? null,
      interviewerName: dto?.baseline_info?.interviewer_name ?? null,

      interviewDate: dto?.baseline_info?.interview_date
        ? new Date(dto.baseline_info.interview_date)
        : null,

      district: dto?.baseline_info?.district ?? null,
      wardNo: dto?.baseline_info?.ward_no ?? null,

      fullName: dto?.household_head?.full_name ?? null,
      gender: dto?.household_head?.gender ?? null,
      phone: dto?.household_head?.phone ?? null,

      idType: dto?.household_head?.id_type ?? null,
      idNumber: dto?.household_head?.id_number ?? null,
      issuedDistrict: dto?.household_head?.issued_district ?? null,

      bankName: dto?.bank_info?.bank_name ?? null,
      branchLocation: dto?.bank_info?.branch_location ?? null,
      accountHolderName: dto?.bank_info?.account_holder_name ?? null,
      accountNumber: dto?.bank_info?.account_number ?? null,
      reEnterAccountNumber: dto?.bank_info?.re_enter_account_number ?? null,

      isSynced: false,
    };
  }

  async create(dto: any) {
    return this.prisma.beneficiary.create({
      data: this.mapDto(dto),
    });
  }

  async findAll() {
    return this.prisma.beneficiary.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async update(id: number, dto: any) {
    return this.prisma.beneficiary.update({
      where: { id: Number(id) },
      data: this.mapDto(dto),
    });
  }

  async remove(id: number) {
    return this.prisma.beneficiary.delete({
      where: { id: Number(id) },
    });
  }
}