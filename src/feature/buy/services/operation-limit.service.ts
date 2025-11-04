import { Injectable } from '@nestjs/common';
import { IStore } from 'src/feature/store';
import { TooManyRequestsException } from 'src/utils';

@Injectable()
export class OperationLimitService {
  private purchases = new Map<string, Map<string, number>>(); // TODO implement on redis

  validateLimit(clientId: string, store: IStore) {
    const now = Date.now();
    const storeid = store._id.toString();
    const lastPurchases =
      this.purchases.get(clientId) || new Map<string, number>();
    const lastPurchaseTime = lastPurchases.get(storeid);

    const cooldownMs = store.buy_cooldown_minutes * 60_000;

    if (lastPurchaseTime && now - lastPurchaseTime < cooldownMs) {
      const remaining = Math.ceil(
        (cooldownMs - (now - lastPurchaseTime)) / 1000,
      );
      throw new TooManyRequestsException(
        `🚫 Too many requests for ${store.producer_id}/${store.product}. Try again in ${remaining}s.`,
      );
    }

    lastPurchases.set(storeid, now);
    this.purchases.set(clientId, lastPurchases);
  }
}
