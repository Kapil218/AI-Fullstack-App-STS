import { Prisma, type Ticket, type TicketStatus } from "@prisma/client";
import { prisma } from "../../../config/db.config.js";

const ticketInclude = {
  createdBy: { select: { id: true, name: true, email: true, role: true } },
  assignedTo: { select: { id: true, name: true, email: true, role: true } },
  comments: {
    orderBy: { createdAt: "asc" as const },
    include: {
      createdBy: { select: { id: true, name: true, email: true, role: true } },
    },
  },
};

export type CreateTicketInput = {
  title: string;
  description: string;
  priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  createdById: string;
  assignedToId?: string | undefined;
};

export type UpdateTicketInput = {
  title?: string | undefined;
  description?: string | undefined;
  priority?: "LOW" | "MEDIUM" | "HIGH" | "URGENT" | undefined;
  assignedToId?: string | null | undefined;
};

export const ticketRepository = {
  create(data: CreateTicketInput) {
    return prisma.ticket.create({
      data: {
        title: data.title,
        description: data.description,
        priority: data.priority,
        createdById: data.createdById,
        assignedToId: data.assignedToId ?? null,
      },
      include: ticketInclude,
    });
  },

  findById(id: string) {
    return prisma.ticket.findUnique({
      where: { id },
      include: ticketInclude,
    });
  },

  findMany(where: Prisma.TicketWhereInput, skip: number, take: number) {
    return prisma.ticket.findMany({
      where,
      skip,
      take,
      orderBy: { updatedAt: "desc" },
      include: {
        createdBy: { select: { id: true, name: true, email: true, role: true } },
        assignedTo: { select: { id: true, name: true, email: true, role: true } },
      },
    });
  },

  count(where: Prisma.TicketWhereInput) {
    return prisma.ticket.count({ where });
  },

  updateById(id: string, data: UpdateTicketInput) {
    const updateData: Prisma.TicketUpdateInput = {};
    if (data.title !== undefined) updateData.title = data.title;
    if (data.description !== undefined) updateData.description = data.description;
    if (data.priority !== undefined) updateData.priority = data.priority;
    if (data.assignedToId !== undefined) {
      updateData.assignedTo =
        data.assignedToId === null
          ? { disconnect: true }
          : { connect: { id: data.assignedToId } };
    }
    return prisma.ticket.update({
      where: { id },
      data: updateData,
      include: ticketInclude,
    });
  },

  updateStatus(id: string, status: TicketStatus) {
    return prisma.ticket.update({
      where: { id },
      data: { status },
      include: ticketInclude,
    });
  },

  createComment(ticketId: string, message: string, createdById: string) {
    return prisma.comment.create({
      data: { ticketId, message, createdById },
      include: {
        createdBy: { select: { id: true, name: true, email: true, role: true } },
      },
    });
  },

  findComments(ticketId: string) {
    return prisma.comment.findMany({
      where: { ticketId },
      orderBy: { createdAt: "asc" },
      include: {
        createdBy: { select: { id: true, name: true, email: true, role: true } },
      },
    });
  },
};

export type TicketWithRelations = Ticket & {
  createdBy: { id: string; name: string; email: string; role: string };
  assignedTo: { id: string; name: string; email: string; role: string } | null;
};
