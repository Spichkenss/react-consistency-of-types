import { UserMapper } from "../lib/user.mapper";
import { getUsersResponseDtoSchema } from "../model/user.dto";

import {
  paginatedUserEntitySchema,
  type PaginatedUserEntity,
} from "../model/user.types";
import type { IUserRepository } from "../api/user-repository.types";

export class UserService {
  constructor(private readonly userRepo: IUserRepository) {}

  async getUsers(params?: {
    limit?: number;
    page?: number;
  }): Promise<PaginatedUserEntity> {
    const response = await this.userRepo.getUsers(params);

    const parsedResponse = getUsersResponseDtoSchema.parse(response);

    const mappedToEntity = parsedResponse.items.map(UserMapper.toEntity);

    return paginatedUserEntitySchema.parse({
      ...parsedResponse,
      items: mappedToEntity,
    });
  }
}
