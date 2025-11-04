import { SortOrder, ObjectId } from 'mongoose';

export declare interface UpdateResult {
  /** Indicates whether this write result was acknowledged. If not, then all other members of this result will be undefined */
  acknowledged: boolean;
  /** The number of documents that matched the filter */
  matchedCount: number;
  /** The number of documents that were modified */
  modifiedCount: number;
  /** The number of documents that were upserted */
  upsertedCount: number;
  /** The identifier of the inserted document if an upsert took place */
  upsertedId: ObjectId;
}

export declare interface DeleteResult {
  /** Indicates whether this write result was acknowledged. If not, then all other members of this result will be undefined. */
  acknowledged: boolean;
  /** The number of documents that were deleted */
  deletedCount: number;
}

export interface IPaginatedParams<T> {
  offset: number;
  limit: number;
  orderBy?: keyof T;
  sortOrder?: SortOrder;
}

export type DateQueryable = {
  gte?: Date;
  gt?: Date;

  lte?: Date;
  lt?: Date;
};

export type QueryableAndOr<T> = {
  and?: Queryable<T>[];
  or?: Queryable<T>[];
};

export type Queryable<T> = {
  [P in keyof T]?: T[P] extends Date ? DateQueryable : T[P] | T[P][];
} & QueryableAndOr<T>;

export type CreationAttributes<T> = Omit<T, 'createdAt' | 'updatedAt' | 'deletedAt'>;
