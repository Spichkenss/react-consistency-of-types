import type { UserDTO } from "../model/user.dto";
import type { UserEntity, UserRole } from "../model/user.types";

export const UserMapper = {
  toEntity: (dto: UserDTO): UserEntity => {
    return {
      id: dto.id,
      email: dto.email,
      role: dto.role as UserRole,
      birthDate: new Date(dto.birthDate),
      fullname: `${dto.name} ${dto.surname}`.trim(),
    };
  },
};
