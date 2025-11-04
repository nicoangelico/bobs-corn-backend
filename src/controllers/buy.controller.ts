import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard, Roles, RolesGuard } from 'src/auth';
import { CreateBuyService, GetAllBuysService } from 'src/feature/buy';
import { ROLES } from 'src/public/constants';
import { BuyBodyDto, PaginateDto } from 'src/public/dtos';
import type { RequestExtended } from 'src/public/interfaces';

@ApiBearerAuth()
@ApiTags('Compras')
@Controller('buy')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BuyController {
  constructor(
    private readonly createBuyService: CreateBuyService,
    private readonly getAllBuysService: GetAllBuysService,
  ) {}

  @Post()
  @Roles(ROLES.CLIENT)
  buy(@Req() request: RequestExtended, @Body() body: BuyBodyDto) {
    return this.createBuyService.create(request.user._id, body);
  }

  @Get('by-client')
  @Roles(ROLES.CLIENT)
  getByClient(@Req() request: RequestExtended, @Query() query: PaginateDto) {
    return this.getAllBuysService.getByClientId(request.user._id, query);
  }

  @Get('by-producer')
  @Roles(ROLES.PRODUCER)
  getByProducer(@Req() request: RequestExtended, @Query() query: PaginateDto) {
    return this.getAllBuysService.getByProducerId(request.user._id, query);
  }
}
