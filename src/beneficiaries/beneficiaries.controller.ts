import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { BeneficiariesService } from './beneficiaries.service';

@Controller('beneficiaries')
export class BeneficiariesController {
  constructor(private readonly service: BeneficiariesService) {}

  
  @Post(['', ':source']) 
  create(@Param('source') source: string, @Body() body: any) {
    console.log("=== BACKEND POST RECEIVED ===");
    console.log("Received Source from URL Param:", source);
    console.log("Received Body:", JSON.stringify(body, null, 2));

    
    const finalSource = source || body.source || null;

    return this.service.create({
      source: finalSource,
      data: body.data || body, 
    });
  }

  @Get()
  findAllWithoutSource() {
    return this.service.findAll(); 
  }


  @Get(':source')
  findAll(@Param('source') source: string) {
    return this.service.findAll(source);
  }


 @Patch(':id')
  update(@Param('id') id: string, @Body() body: any) {
    console.log("=== BACKEND PATCH RECEIVED ===");
    console.log("Received ID from URL Param:", id, "Type:", typeof id);
    console.log("Received Body:", JSON.stringify(body));

    return this.service.update(Number(id), {
      source: body.source || undefined,
      data: body.data ? body.data : body, 
    });
  }


  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(Number(id));
  }
}