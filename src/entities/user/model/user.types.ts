import z from "zod";
import { createPaginatedResponseSchema } from "../../../shared/api/api.types";

export enum UserRole {
  ADMIN = "admin",
  GUEST = "guest",
}

export const userEntitySchema = z.object({
  id: z.string(),
  fullname: z.string(),
  email: z.string(),
  birthDate: z.date(),
  role: z.enum(UserRole),
});

export type UserEntity = z.infer<typeof userEntitySchema>;

export const paginatedUserEntitySchema =
  createPaginatedResponseSchema(userEntitySchema);

export type PaginatedUserEntity = z.infer<typeof paginatedUserEntitySchema>;
