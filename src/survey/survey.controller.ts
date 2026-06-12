import { Controller, Get, Post, Patch, Delete, Body, Param, Query,ParseIntPipe } from '@nestjs/common';
import { SurveyService } from './survey.service';

@Controller('survey')
export class SurveyController {
  constructor(private readonly surveyService: SurveyService) {}

  
  @Post()
  create(@Body() body: any) {
    console.log("Received survey data:", body);
    return this.surveyService.create(body);
  }

  
  @Get()
  findAll(@Query('surveyType') surveyType?: string) {
    return this.surveyService.findAll(surveyType);
  }
      
  @Patch(':id')
update(
  @Param('id', ParseIntPipe) id: number,
  @Body() body: any,
) {
  console.log('PATCH HIT');
  console.log('ID:', id);
  console.log('BODY:', body);

  return this.surveyService.update(id, body);
}
  
  
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.surveyService.remove(id);
  }
}