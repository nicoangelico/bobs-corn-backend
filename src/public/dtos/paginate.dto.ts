import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { IPaginate } from '../interfaces';

export class PaginateDto implements IPaginate {
  @ApiProperty({ example: 10, description: 'Límite por página', default: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  limit: number = 10;

  @ApiProperty({ example: 1, description: 'Número de página', default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  page: number = 1;
}
