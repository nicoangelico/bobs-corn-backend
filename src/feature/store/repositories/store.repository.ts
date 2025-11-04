import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { BaseMongooseRepository } from 'src/provider/mongodb';
import { IStore, Store } from '../schemas';

@Injectable()
export class StoreRepository extends BaseMongooseRepository<IStore> {
  constructor(
    @InjectModel(Store.name)
    protected readonly store: Model<IStore>
  ) {
    super(store);
  }

}
