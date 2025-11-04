import { FilterQuery } from 'mongoose';

import { DateQueryable, Queryable } from '../types';

type MongooseDateFilter = {
  $gt?: Date;
  $gte?: Date;
  $lt?: Date;
  $lte?: Date;
};

const DateQueryableKeys = ['gt', 'gte', 'lt', 'lte'];

export class CustomTypesToMongooseMapper {
  public static toQueryOptions<T>(filter: Queryable<T>): FilterQuery<T> {
    return this.filterToMongoose(filter);
  }

  public static filterToMongoose<T>(filter: Queryable<T>): FilterQuery<T> {
    Object.keys(filter).forEach((key) => {
      if (this.keyIsDateQueryable(key, filter)) {
        filter[key] = this.dateQueryableToMongoose(filter[key]);
      } else if (this.keyIsAndOr(key, filter)) {
        this.addAndOrToFilter(filter);
      }
    });

    return filter;
  }

  private static dateQueryableToMongoose(dateQueryable: DateQueryable): MongooseDateFilter {
    const dateFilter: MongooseDateFilter = {};

    Object.entries(dateQueryable).forEach(([key, value]) => {
      if (value) {
        dateFilter[`$${key}`] = value;
      }
    });

    return dateFilter;
  }

  private static addAndOrToFilter<T>(filter: Queryable<T>): void {
    if (filter.and) {
      // @ts-expect-error: $and is not typed in Queryable, but it is in FilterQuery
      filter.$and = filter.and.map((andFilter) => this.filterToMongoose(andFilter));
      delete filter.and;
    }

    if (filter.or) {
      // @ts-expect-error: $or is not typed in Queryable, but it is in FilterQuery
      filter.$or = filter.or.map((orFilter) => this.filterToMongoose(orFilter));
      delete filter.or;
    }
  }

  private static keyIsDateQueryable<T>(key: string, filter: Queryable<T>): boolean {
    return (
      filter[key] &&
      typeof filter[key] === 'object' &&
      !Array.isArray(filter[key]) &&
      !!Object.keys(filter[key]).find((k) => DateQueryableKeys.includes(k))
    );
  }

  private static keyIsAndOr<T>(key: string, filter: Queryable<T>): boolean {
    return typeof filter[key] === 'object';
  }
}
