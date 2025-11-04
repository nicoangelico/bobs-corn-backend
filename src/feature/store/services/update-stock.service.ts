import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { StoreRepository } from '../repositories';
import { ClientSession } from 'mongoose';

@Injectable()
export class UpdateStockService {
  constructor(private readonly storeRepository: StoreRepository) {}

  async update(_id: string, amount: number, session?: ClientSession) {
    const store = await this.storeRepository.getOne({ _id });
    if (!store) {
      throw new NotFoundException('Store not found');
    }

    if (store.stock < amount) {
      throw new BadRequestException('Insufficient stock');
    }

    store.stock = store.stock - amount;

    return await this.storeRepository.updateOne({ _id }, store, { session },);
  }
}
