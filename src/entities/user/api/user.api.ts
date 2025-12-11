import axios from "axios";
import type { IUserRepository } from "./user-repository.types";
import type {
  GetUsersRequestDto,
  GetUsersResponseDto,
} from "../model/user.dto";

export class UserApi implements IUserRepository {
  async getUsers(params?: GetUsersRequestDto): Promise<GetUsersResponseDto> {
    const response = await axios.get<GetUsersResponseDto>(
      "http://localhost:3000/api/users",
      {
        params,
      }
    );

    return response.data;
  }
}
