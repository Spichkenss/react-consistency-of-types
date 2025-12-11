import type {
  GetUsersRequestDto,
  GetUsersResponseDto,
} from "../model/user.dto";

export interface IUserRepository {
  getUsers: (dto?: GetUsersRequestDto) => Promise<GetUsersResponseDto>;
}
