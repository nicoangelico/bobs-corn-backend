import { Module } from '@nestjs/common';
import {
  CreateBuyService,
  GetAllBuysService,
  OperationLimitService,
} from './services';
import { MongooseModule } from '@nestjs/mongoose';
import { BuySchema } from './schemas';
import { StoreModule } from '../store/store.module';
import { BuyRepository } from './repositories';
import { UserModule } from '../user/user.module';

@Module({
  imports: [MongooseModule.forFeature([BuySchema]), StoreModule, UserModule],
  providers: [
    BuyRepository,
    CreateBuyService,
    GetAllBuysService,
    OperationLimitService,
  ],
  exports: [CreateBuyService, GetAllBuysService],
})
export class BuyModule {}
