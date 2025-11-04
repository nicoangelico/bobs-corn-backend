import { Module } from '@nestjs/common';
import { GetStoresService, UpdateStockService } from './services';
import { MongooseModule } from '@nestjs/mongoose';
import { StoreSchema } from './schemas';
import { StoreRepository } from './repositories';
import { UserModule } from '../user/user.module';

@Module({
  imports: [MongooseModule.forFeature([StoreSchema]), UserModule],
  providers: [StoreRepository, GetStoresService, UpdateStockService],
  exports: [GetStoresService, UpdateStockService],
})
export class StoreModule {}
