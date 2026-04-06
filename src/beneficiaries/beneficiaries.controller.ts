import { Controller, Get, Post, Body } from '@nestjs/common';
import { BeneficiariesService } from './beneficiaries.service';

@Controller('beneficiaries')
export class BeneficiariesController {
  constructor(private readonly beneficiariesService: BeneficiariesService) {}

  @Post()
  create(@Body() data: any) {
    return this.beneficiariesService.create(data);
  }

  @Get()
  findAll() {
    return this.beneficiariesService.findAll();
  }
}