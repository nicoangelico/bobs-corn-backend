import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema } from 'mongoose';
import { IStore } from './store.entity';
import { GRAIN } from 'src/public/constants';

export type StoreDocument = HydratedDocument<Store>;

@Schema()
export class Store implements IStore {
  @Prop({
    required: true,
    type: MongooseSchema.Types.ObjectId,
    auto: true,
  })
  _id!: string;

  @Prop({
    required: true,
    type: MongooseSchema.Types.String,
  })
  producer_id!: string;

  @Prop({
    required: true,
    type: MongooseSchema.Types.String,
  })
  product!: GRAIN;

  @Prop({
    required: true,
    type: MongooseSchema.Types.Number,
  })
  stock!: number;

  @Prop({
    required: true,
    type: MongooseSchema.Types.Number,
  })
  buy_cooldown_minutes!: number;
}

const schema = SchemaFactory.createForClass(Store);

export const StoreSchema = { name: Store.name, schema };
