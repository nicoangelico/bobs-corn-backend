import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { BaseMongooseRepository } from 'src/provider/mongodb';
import { User, IUser } from '../schemas';

@Injectable()
export class UserRepository extends BaseMongooseRepository<IUser> {
  constructor(
    @InjectModel(User.name)
    protected readonly user: Model<IUser>,
  ) {
    super(user);
  }

  async findByIds(ids: string[]): Promise<User[]> {
    const query = { _id: { $in: ids } };
    return await this.user.find(query, null, null);
  }
}
