import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard, Roles, RolesGuard } from 'src/auth';
import { GetStoresService } from 'src/feature/store';
import { ROLES } from 'src/public/constants';
import type { RequestExtended } from 'src/public/interfaces';

@ApiBearerAuth()
@ApiTags('Almacen')
@Controller('store')
@UseGuards(JwtAuthGuard, RolesGuard)
export class StoreController {
  constructor(private readonly getStoresService: GetStoresService) {}

  @Get('/by-client')
  @Roles(ROLES.CLIENT)
  getAllByClient() {
    return this.getStoresService.getAll();
  }

  @Get('/by-producer')
  @Roles(ROLES.PRODUCER)
  getAllByProducer(@Req() request: RequestExtended) {
    return this.getStoresService.getAllByProducer(request.user._id);
  }
}
