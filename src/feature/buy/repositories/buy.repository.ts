import { Injectable } from '@nestjs/common';
import { FilterQuery, Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { BaseMongooseRepository } from 'src/provider/mongodb';
import { Buy, IBuy } from '../schemas';
import { IPaginate } from 'src/public/interfaces';

@Injectable()
export class BuyRepository extends BaseMongooseRepository<IBuy> {
  constructor(
    @InjectModel(Buy.name)
    protected readonly buy: Model<IBuy>
  ) {
    super(buy);
  }

  async getAllPaginated(
    filter: FilterQuery<IBuy>,
    query: IPaginate
  ): Promise<{
    data: IBuy[];
    total: number;
    page: number;
    pages: number;
  }> {
    const { limit = 10, page = 1 } = query;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.buy.find(filter).sort({ date: -1 }).skip(skip).limit(limit).exec(),
      this.buy.countDocuments(filter),
    ]);

    const pages = Math.ceil(total / limit);

    return { data, total, page, pages };
  }

}
