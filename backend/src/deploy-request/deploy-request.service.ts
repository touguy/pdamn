import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DeployRequest } from '../entities/deploy-request.entity';
import { CreateDeployRequestDto } from './dto/create-deploy-request.dto';

@Injectable()
export class DeployRequestService {
  constructor(
    @InjectRepository(DeployRequest)
    private readonly deployRequestRepository: Repository<DeployRequest>,
  ) {}

  async create(createDeployDto: CreateDeployRequestDto): Promise<DeployRequest> {
    const deployRequest = this.deployRequestRepository.create({
      ...createDeployDto,
      statusCd: 1, // Default status: 1 (요청 접수)
    });
    return this.deployRequestRepository.save(deployRequest);
  }

  async findAll(): Promise<DeployRequest[]> {
    return this.deployRequestRepository.find({
      order: { createTimestamp: 'DESC' },
    });
  }

  async findOne(id: number): Promise<DeployRequest> {
    const request = await this.deployRequestRepository.findOne({ where: { id } });
    if (!request) {
      throw new NotFoundException(`DeployRequest with ID ${id} not found`);
    }
    return request;
  }

  // Update status (e.g., approve, reject)
  async updateStatus(id: number, statusCd: number, resId: string, comments: string): Promise<DeployRequest> {
    const request = await this.findOne(id);
    request.statusCd = statusCd;
    request.resId = resId;
    request.resComments = comments;
    return this.deployRequestRepository.save(request);
  }
}
