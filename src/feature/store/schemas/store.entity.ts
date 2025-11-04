import { GRAIN } from 'src/public/constants';

export interface IStore {
  _id: string;
  producer_id: string;
  product: GRAIN;
  stock: number;
  buy_cooldown_minutes: number;
}
