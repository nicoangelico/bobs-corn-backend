/* eslint-disable @typescript-eslint/no-unsafe-argument */
import {
  UpdateQuery,
  SortOrder,
  QueryOptions,
  HydratedDocument,
  Model,
} from 'mongoose';

import {
  IPaginatedParams,
  DeleteResult,
  Queryable,
  CreationAttributes,
} from './types';
import { CustomTypesToMongooseMapper } from './utils/custom-types-to-mongoose-mapper';

const descSort: SortOrder = 'desc';
const ascSort: SortOrder = 'asc';

export abstract class BaseMongooseRepository<T> {
  protected readonly model: Model<T>;

  constructor(model: Model<T>) {
    this.model = model;
  }

  public getAll(
    filter?: Queryable<T>,
    options?: QueryOptions<T>,
  ): Promise<T[]> {
    const mongooseFilter = filter
      ? CustomTypesToMongooseMapper.toQueryOptions(filter)
      : {};
    return this.model.find(mongooseFilter, null, options);
  }

  public count(filter?: Queryable<T>): Promise<number> {
    const mongooseFilter = filter
      ? CustomTypesToMongooseMapper.toQueryOptions(filter)
      : {};
    return this.model.countDocuments(mongooseFilter).lean();
  }

  public async getPaginated(
    paginated: IPaginatedParams<T>,
    filter?: Queryable<T>,
    options?: QueryOptions<T>,
  ): Promise<T[]> {
    const mongooseFilter = filter
      ? CustomTypesToMongooseMapper.toQueryOptions(filter)
      : {};

    const { offset, limit, orderBy, sortOrder } = paginated;

    const defaultUniqueOrder = { _id: descSort };
    const orderByKey = orderBy ? String(orderBy) : 'createdAt';
    const sortOrderKey =
      sortOrder || (orderByKey === 'createdAt' ? descSort : ascSort);
    const sortCriteria = { [orderByKey]: sortOrderKey };

    return this.model
      .find(mongooseFilter, null, options)
      .skip(offset)
      .limit(limit)
      .sort({
        ...sortCriteria,
        ...defaultUniqueOrder,
      });
  }

  public getOne(
    filter: Queryable<T>,
    options?: QueryOptions<T>,
  ): Promise<T | null> {
    const mongooseFilter = CustomTypesToMongooseMapper.toQueryOptions(filter);
    return this.model.findOne(mongooseFilter, null, options);
  }

  public async create(
    entity: CreationAttributes<Omit<T, '_id'>>,
    options?: QueryOptions<T>,
  ): Promise<HydratedDocument<T>> {
    const insertedData = await this.model.create([entity], options);
    return insertedData[0];
  }

  public async updateOne(
    filter: Record<string, any>,
    update: UpdateQuery<T>,
    options?: any,
  ): Promise<any> {
    const mongooseFilter = filter;
    return this.model.updateOne(mongooseFilter, update, options).exec();
  }

  public deleteOne(filter: Queryable<T>, options?: any): Promise<DeleteResult> {
    const mongooseFilter = CustomTypesToMongooseMapper.toQueryOptions(filter);

    return this.model.deleteOne(mongooseFilter, options).lean();
  }

  public deleteMany(
    filter: Queryable<T>,
    options?: any,
  ): Promise<DeleteResult> {
    const mongooseFilter = CustomTypesToMongooseMapper.toQueryOptions(filter);

    return this.model.deleteMany(mongooseFilter, options).lean();
  }
}
