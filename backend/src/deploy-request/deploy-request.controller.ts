import { Controller, Get, Post, Body, Param, Patch, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { DeployRequestService } from './deploy-request.service';
import { CreateDeployRequestDto } from './dto/create-deploy-request.dto';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('deploy-requests')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('deploy-requests')
export class DeployRequestController {
  constructor(private readonly deployRequestService: DeployRequestService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new deploy request' })
  @ApiResponse({ status: 201, description: 'The record has been successfully created.' })
  create(@Body() createDeployDto: CreateDeployRequestDto) {
    return this.deployRequestService.create(createDeployDto);
  }

  @Get()
  @ApiOperation({ summary: 'List all deploy requests' })
  findAll() {
    return this.deployRequestService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a deploy request by ID' })
  findOne(@Param('id') id: string) {
    return this.deployRequestService.findOne(+id);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update deploy request status' })
  updateStatus(
    @Param('id') id: string,
    @Body('statusCd') statusCd: number,
    @Body('resComments') resComments: string,
    @Req() req: any,
  ) {
    const resId = req.user.username; // Taken from JWT payload
    return this.deployRequestService.updateStatus(+id, statusCd, resId, resComments || '');
  }
}
