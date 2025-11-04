import { Injectable } from '@nestjs/common';
import { BuyRepository } from '../repositories';
import { GetUserService } from 'src/feature/user';
import { IPaginate } from 'src/public/interfaces';

@Injectable()
export class GetAllBuysService {
  constructor(
    private readonly buyRepository: BuyRepository,
    private readonly getUserService: GetUserService,
  ) {}

  async getByClientId(client_id: string, options: IPaginate) {
    const buys = await this.buyRepository.getAllPaginated(
      { client_id },
      options,
    );

    return buys.data.map((b) => {
      return {
        _id: b._id.toString(),
        product: b.product,
        amount: b.amount,
        date: b.date,
      };
    });
  }

  async getByProducerId(producer_id: string, options: IPaginate) {
    const buys = await this.buyRepository.getAllPaginated(
      { producer_id },
      options,
    );

    const clientIds = buys.data.map((b) => b.client_id);

    const clients = await this.getUserService.getUserByIds(clientIds);

    const response = buys.data.map((b) => {
      const client = clients.find(
        (c) => c._id.toString() === b.client_id.toString(),
      );

      return {
        _id: b._id.toString(),
        product: b.product,
        amount: b.amount,
        date: b.date,
        client_name: client.name,
      };
    });

    return response;
  }
}
