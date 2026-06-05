import { Module } from '@nestjs/common';
import { SurveyModule } from './survey/survey.module';
import { BeneficiariesModule } from './beneficiaries/beneficiaries.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [SurveyModule, BeneficiariesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}