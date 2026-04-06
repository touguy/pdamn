import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DeployRequestService } from './deploy-request.service';
import { DeployRequestController } from './deploy-request.controller';
import { DeployRequest } from '../entities/deploy-request.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DeployRequest])],
  controllers: [DeployRequestController],
  providers: [DeployRequestService],
  exports: [DeployRequestService],
})
export class DeployRequestModule {}
