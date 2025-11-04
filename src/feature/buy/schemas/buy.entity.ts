import { GRAIN } from 'src/public/constants';

export interface IBuy {
  _id: string;
  producer_id: string;
  store_id: string;
  product: GRAIN;
  client_id: string;
  amount: number;
  date: Date;
}
