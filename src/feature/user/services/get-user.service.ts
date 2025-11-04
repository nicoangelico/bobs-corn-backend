import { Injectable } from '@nestjs/common';
import { UserRepository } from '../repositories';
import { ROLES } from 'src/public/constants';

@Injectable()
export class GetUserService {
  constructor(private readonly userRepository: UserRepository) {}

  async getUserByIds(ids: string[]) {
    return await this.userRepository.findByIds(ids);
  }

  async getAllProducers() {
    return await this.userRepository.getAll({ role: ROLES.PRODUCER });
  }
}
