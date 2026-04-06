import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApproveLineTemplate } from '../entities/approve-line-template.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ApproveLineTemplate])],
  controllers: [],
  providers: [],
})
export class ApproveLineModule {}
