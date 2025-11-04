import { Injectable } from '@nestjs/common';
import { StoreRepository } from '../repositories';
import { GetUserService } from 'src/feature/user';
import { ClientSession } from 'mongoose';

@Injectable()
export class GetStoresService {
  constructor(
    private readonly storeRepository: StoreRepository,
    private readonly getUserService: GetUserService,
  ) {}

  async getAll() {
    const stores = await this.storeRepository.getAll();

    const producers = await this.getUserService.getAllProducers();

    const response = stores.map((s) => {
      const producer = producers.find(
        (p) => p._id.toString() === s.producer_id.toString(),
      );

      return { 
        _id: s._id.toString(),
        product: s.product,
        stock: s.stock,
        buy_cooldown_minutes: s.buy_cooldown_minutes,
        producer_name: producer.name,
      };
    });

    return response;
  }

  async getAllByProducer(producer_id: string) {
    return await this.storeRepository.getAll({ producer_id });
  }

  async getAllByProducerId(producer_id: string) {
    return await this.storeRepository.getAll({ producer_id });
  }

  async get(_id: string, session?: ClientSession) {
    return await this.storeRepository.getOne({ _id }, { session });
  }
}
