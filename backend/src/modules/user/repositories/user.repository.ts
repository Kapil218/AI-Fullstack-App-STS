import { Prisma, type UserRole } from "@prisma/client";
import { prisma } from "../../../config/db.config.js";

const publicSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  createdAt: true,
} as const;

export type CreateUserInput = {
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
};

export type UpdateUserInput = {
  name?: string;
  email?: string;
  passwordHash?: string;
  role?: UserRole;
};

export const userRepository = {
  findMany(where: Prisma.UserWhereInput, skip: number, take: number) {
    return prisma.user.findMany({
      where,
      skip,
      take,
      orderBy: { createdAt: "desc" },
      select: publicSelect,
    });
  },

  count(where: Prisma.UserWhereInput) {
    return prisma.user.count({ where });
  },

  findById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      select: publicSelect,
    });
  },

  findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  create(data: CreateUserInput) {
    return prisma.user.create({
      data,
      select: publicSelect,
    });
  },

  updateById(id: string, data: UpdateUserInput) {
    return prisma.user.update({
      where: { id },
      data,
      select: publicSelect,
    });
  },

  deleteById(id: string) {
    return prisma.user.delete({ where: { id } });
  },

  countTicketReferences(userId: string) {
    return prisma.ticket.count({
      where: {
        OR: [{ createdById: userId }, { assignedToId: userId }],
      },
    });
  },
};
