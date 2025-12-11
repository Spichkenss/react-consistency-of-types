import z from "zod";
import {
  createPaginatedRequestSchema,
  createPaginatedResponseSchema,
} from "../../../shared/api/api.types";

export const userDtoSchema = z.object({
  id: z.string(),
  name: z.string(),
  surname: z.string(),
  email: z.string(),
  birthDate: z.string(),
  role: z.string(),
});

export const getUsersRequestDtoSchema = createPaginatedRequestSchema();

export const getUsersResponseDtoSchema =
  createPaginatedResponseSchema(userDtoSchema);

export type UserDTO = z.infer<typeof userDtoSchema>;
export type GetUsersRequestDto = z.infer<typeof getUsersRequestDtoSchema>;
export type GetUsersResponseDto = z.infer<typeof getUsersResponseDtoSchema>;
