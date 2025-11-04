import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { BuyRepository } from '../repositories';
import { IBuy } from '../schemas';
import { IBuyBody } from 'src/public/interfaces';
import { OperationLimitService } from './operation-limit.service';
import { GetStoresService, UpdateStockService } from 'src/feature/store';
import { CreationAttributes } from 'src/provider/mongodb';
import { transaction } from 'src/utils';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Injectable()
export class CreateBuyService {
  constructor(
    @InjectConnection() private readonly connection: Connection,
    private readonly buyRepository: BuyRepository,
    private readonly operationLimitService: OperationLimitService,
    private readonly updateStockService: UpdateStockService,
    private readonly getStoresService: GetStoresService,
  ) {}

  async create(client_id: string, body: IBuyBody): Promise<IBuy> {
    const now = new Date();

    return transaction(this.connection, async (session) => {
      const store = await this.getStoresService.get(body.storeId);
      if (!store) {
        throw new NotFoundException('Store not found');
      }

      if (store.stock < 1) {
        throw new BadRequestException('Out of stock');
      }

      this.operationLimitService.validateLimit(client_id, store);

      await this.updateStockService.update(store._id, 1, session);

      const data: CreationAttributes<Omit<IBuy, '_id'>> = {
        store_id: body.storeId,
        producer_id: store.producer_id,
        client_id,
        amount: 1,
        product: store.product,
        date: now,
      };
      return await this.buyRepository.create(data, { session });
    });
  }
}
