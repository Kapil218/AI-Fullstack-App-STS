import bcrypt from "bcrypt";
import { Prisma, type UserRole } from "@prisma/client";
import { StatusCodes } from "http-status-codes";
import { ApiError } from "../../../utils/ApiError.js";
import { createPaginationMeta } from "../../../utils/pagination.js";
import type { AuthUser } from "../../../types/express.d.js";
import { userRepository } from "../repositories/user.repository.js";
import type {
  CreateUserBody,
  ListUsersQuery,
  UpdateUserBody,
} from "../types/user.types.js";

const buildSearchWhere = (search?: string): Prisma.UserWhereInput => {
  if (!search) return {};
  return {
    OR: [
      { name: { contains: search, mode: "insensitive" } },
      { email: { contains: search, mode: "insensitive" } },
    ],
  };
};

const isStaff = (role: UserRole) => role === "ADMIN" || role === "AGENT";

export const userService = {
  async listUsers(query: ListUsersQuery, user: AuthUser) {
    if (!isStaff(user.role)) {
      throw new ApiError(StatusCodes.FORBIDDEN, "Insufficient permissions");
    }

    const where: Prisma.UserWhereInput = {
      ...buildSearchWhere(query.search),
      ...(query.role ? { role: query.role } : {}),
    };

    const skip = (query.page - 1) * query.limit;
    const [users, total] = await Promise.all([
      userRepository.findMany(where, skip, query.limit),
      userRepository.count(where),
    ]);

    return {
      users,
      meta: createPaginationMeta(query.page, query.limit, total),
    };
  },

  async getUserById(id: string, user: AuthUser) {
    if (user.role !== "ADMIN") {
      throw new ApiError(StatusCodes.FORBIDDEN, "Only admins can view user details");
    }

    const found = await userRepository.findById(id);
    if (!found) {
      throw new ApiError(StatusCodes.NOT_FOUND, "User not found");
    }
    return found;
  },

  async createUser(payload: CreateUserBody, user: AuthUser) {
    if (user.role !== "ADMIN") {
      throw new ApiError(StatusCodes.FORBIDDEN, "Only admins can create users");
    }

    const existing = await userRepository.findByEmail(payload.email);
    if (existing) {
      throw new ApiError(StatusCodes.CONFLICT, "Email already in use");
    }

    const passwordHash = await bcrypt.hash(payload.password, 10);
    return userRepository.create({
      name: payload.name,
      email: payload.email,
      passwordHash,
      role: payload.role,
    });
  },

  async updateUser(id: string, payload: UpdateUserBody, user: AuthUser) {
    if (user.role !== "ADMIN") {
      throw new ApiError(StatusCodes.FORBIDDEN, "Only admins can update users");
    }

    const existing = await userRepository.findById(id);
    if (!existing) {
      throw new ApiError(StatusCodes.NOT_FOUND, "User not found");
    }

    if (payload.email && payload.email !== existing.email) {
      const emailTaken = await userRepository.findByEmail(payload.email);
      if (emailTaken) {
        throw new ApiError(StatusCodes.CONFLICT, "Email already in use");
      }
    }

    const updateData: {
      name?: string;
      email?: string;
      passwordHash?: string;
      role?: UserRole;
    } = {};

    if (payload.name !== undefined) updateData.name = payload.name;
    if (payload.email !== undefined) updateData.email = payload.email;
    if (payload.role !== undefined) updateData.role = payload.role;
    if (payload.password !== undefined) {
      updateData.passwordHash = await bcrypt.hash(payload.password, 10);
    }

    return userRepository.updateById(id, updateData);
  },

  async deleteUser(id: string, user: AuthUser) {
    if (user.role !== "ADMIN") {
      throw new ApiError(StatusCodes.FORBIDDEN, "Only admins can delete users");
    }

    if (id === user.id) {
      throw new ApiError(StatusCodes.BAD_REQUEST, "You cannot delete your own account");
    }

    const existing = await userRepository.findById(id);
    if (!existing) {
      throw new ApiError(StatusCodes.NOT_FOUND, "User not found");
    }

    const ticketRefs = await userRepository.countTicketReferences(id);
    if (ticketRefs > 0) {
      throw new ApiError(
        StatusCodes.CONFLICT,
        "Cannot delete user with associated tickets",
      );
    }

    await userRepository.deleteById(id);
  },
};
