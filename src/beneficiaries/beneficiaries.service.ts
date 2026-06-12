import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class BeneficiariesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: any) {
    console.log("REQUEST BODY:", JSON.stringify(dto, null, 2));

    
    const formData = dto.data ? dto.data : dto; 

    return this.prisma.beneficiary.create({
      data: {
        source: dto.source || formData.source || null,
        
        fullName: formData.fullName || formData.full_name || null,
        phone: formData.phone || formData.phone_number || null,
        gender: formData.gender || null,
        district: formData.district || null,
        wardNo: formData.wardNo ? String(formData.wardNo) : null,
        consent: formData.consent ?? null,
        interviewer_name: formData.interviewer_name || formData.interviewerName || null,
        interviewDate: formData.interviewDate ? new Date(formData.interviewDate) : null,

        extras: formData, 
        isSynced: false,
      },
    });
  }

  async findAll(source?: string) {
    return this.prisma.beneficiary.findMany({
      where: source ? { source } : {},
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    return this.prisma.beneficiary.findUnique({
      where: { id },
    });
  }
  
  async update(id: number, dto: any) {

    const formData = dto.data ? dto.data : dto;

    return this.prisma.beneficiary.update({
      where: { id },
      data: {
        source: dto.source || formData.source || undefined,
        
        
        fullName: formData.fullName || formData.full_name || undefined,
        phone: formData.phone || formData.phone_number || undefined,
        gender: formData.gender || undefined,
        district: formData.district || undefined,
        wardNo: formData.wardNo ? String(formData.wardNo) : undefined,
        consent: formData.consent ?? undefined,
        interviewer_name: formData.interviewer_name || formData.interviewerName || undefined,


        extras: formData, 
      },
    });
  }

  async remove(id: number) {
    return this.prisma.beneficiary.delete({
      where: { id },
    });
  }
}