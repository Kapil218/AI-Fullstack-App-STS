import type { z } from "zod";
import type {
  createUserBodySchema,
  updateUserBodySchema,
  listUsersQuerySchema,
  userParamsSchema,
} from "../validators/user.validators.js";

export type CreateUserBody = z.infer<typeof createUserBodySchema>;
export type UpdateUserBody = z.infer<typeof updateUserBodySchema>;
export type ListUsersQuery = z.infer<typeof listUsersQuerySchema>;
export type UserParams = z.infer<typeof userParamsSchema>;
