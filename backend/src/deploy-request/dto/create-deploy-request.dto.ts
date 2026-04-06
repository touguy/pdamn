import { IsNotEmpty, IsString, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateDeployRequestDto {
  @ApiProperty({ description: 'Repository owner (organization or user)' })
  @IsString()
  @IsNotEmpty()
  repoOwner: string;

  @ApiProperty({ description: 'Repository name' })
  @IsString()
  @IsNotEmpty()
  repoName: string;

  @ApiProperty({ description: 'Pull Request ID' })
  @IsNumber()
  @IsNotEmpty()
  prId: string;

  @ApiProperty({ description: 'Job Code (e.g. 1: Normal, 2: Hotfix)' })
  @IsNumber()
  @IsNotEmpty()
  jobCd: number;

  @ApiProperty({ description: 'Requester ID' })
  @IsString()
  @IsNotEmpty()
  reqId: string;

  @ApiPropertyOptional({ description: 'Request Title' })
  @IsString()
  @IsOptional()
  reqTitle?: string;

  @ApiPropertyOptional({ description: 'Request Comments' })
  @IsString()
  @IsOptional()
  reqComments?: string;
}
