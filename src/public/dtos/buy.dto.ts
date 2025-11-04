import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { IBuyBody } from '../interfaces';

export class BuyBodyDto implements IBuyBody {
  @ApiProperty({ example: 'store-123', description: 'Id Almacen' })
  @IsString()
  storeId: string;
}