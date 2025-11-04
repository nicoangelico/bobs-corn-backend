import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema } from 'mongoose';
import { IBuy } from './buy.entity';
import { GRAIN } from 'src/public/constants';

export type BuyDocument = HydratedDocument<Buy>;

@Schema()
export class Buy implements IBuy {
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
  store_id!: string;

  @Prop({
    required: true,
    type: MongooseSchema.Types.String,
  })
  producer_id!: string;

  @Prop({
    required: true,
    type: MongooseSchema.Types.String,
  })
  client_id!: string;

  @Prop({
    required: true,
    type: MongooseSchema.Types.String,
  })
  product!: GRAIN;

  @Prop({
    required: true,
    type: MongooseSchema.Types.Number,
  })
  amount!: number;

  @Prop({
    required: true,
    type: MongooseSchema.Types.Date,
    default: Date.now,
  })
  date!: Date;
}

const schema = SchemaFactory.createForClass(Buy);

export const BuySchema = { name: Buy.name, schema };
