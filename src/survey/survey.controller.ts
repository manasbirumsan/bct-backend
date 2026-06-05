// survey.controller.ts
import { Controller, Post, Body, Get } from '@nestjs/common';
import { SurveyService } from './survey.service';

@Controller('survey')
export class SurveyController {
  constructor(private readonly surveyService: SurveyService) {}

  @Post()
  create(@Body() data: any) {
    return this.surveyService.create(data);
  }

  @Get()
  findAll() {
    return this.surveyService.findAll();
  }
}