import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class SurveyService {
  constructor(private prisma: PrismaService) {}


  async create(body: any) {
    console.log('WORKING BODY', body);

    return this.prisma.survey.create({
      data: {
        surveyType: body.surveyType,
        title: body.title,
        data: body.data,
      },
    });
  }

  
  async findAll(surveyType?: string) {
    return this.prisma.survey.findMany({
      where: surveyType ? { surveyType } : {},
      orderBy: { createdAt: 'desc' },
    });
  }

  async update(id: number, body: any) {
  try {
    console.log('UPDATE ID:', id);
    console.log('UPDATE BODY:', body);

    const survey = await this.prisma.survey.findUnique({
      where: { id },
    });

    console.log('FOUND SURVEY:', survey);

    const result = await this.prisma.survey.update({
      where: { id },
      data: {
        surveyType: body.surveyType,
        title: body.title,
        data: body.data,
      },
    });

    return result;
  } catch (error) {
    console.error('UPDATE ERROR:', error);
    throw error;
  }
}

async remove(id: number) {
    return this.prisma.survey.delete({
      where: { id },
    });
  }
}