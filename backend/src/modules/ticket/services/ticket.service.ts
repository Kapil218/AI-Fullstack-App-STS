import { Prisma, type UserRole } from "@prisma/client";
import { StatusCodes } from "http-status-codes";
import { ApiError } from "../../../utils/ApiError.js";
import { createPaginationMeta } from "../../../utils/pagination.js";
import type { AuthUser } from "../../../types/express.d.js";
import { TICKET_SEARCHABLE_FIELDS } from "../constants/ticket.constants.js";
import { ticketRepository } from "../repositories/ticket.repository.js";
import {
  assertTransition,
  getAllowedTransitions,
} from "./ticket-state-machine.js";
import type {
  CreateCommentBody,
  CreateTicketBody,
  ListTicketsQuery,
  UpdateTicketBody,
  UpdateTicketStatusBody,
} from "../types/ticket.types.js";

const isStaff = (role: UserRole) => role === "ADMIN" || role === "AGENT";

const buildSearchWhere = (search?: string): Prisma.TicketWhereInput => {
  if (!search) return {};
  return {
    OR: TICKET_SEARCHABLE_FIELDS.map((field) => ({
      [field]: { contains: search, mode: "insensitive" as const },
    })),
  };
};

const assertTicketAccess = (
  ticket: { createdById: string },
  user: AuthUser,
): void => {
  if (isStaff(user.role)) return;
  if (ticket.createdById !== user.id) {
    throw new ApiError(StatusCodes.FORBIDDEN, "You do not have access to this ticket");
  }
};

export const ticketService = {
  async createTicket(payload: CreateTicketBody, user: AuthUser) {
    if (payload.assignedToId && !isStaff(user.role)) {
      throw new ApiError(StatusCodes.FORBIDDEN, "Only agents can assign tickets on create");
    }
    return ticketRepository.create({
      title: payload.title,
      description: payload.description,
      priority: payload.priority,
      createdById: user.id,
      assignedToId: payload.assignedToId,
    });
  },

  async listTickets(query: ListTicketsQuery, user: AuthUser) {
    const where: Prisma.TicketWhereInput = {
      ...buildSearchWhere(query.search),
      ...(query.status ? { status: query.status } : {}),
      ...(query.priority ? { priority: query.priority } : {}),
      ...(query.assignedToId ? { assignedToId: query.assignedToId } : {}),
      ...(!isStaff(user.role) ? { createdById: user.id } : {}),
    };

    const skip = (query.page - 1) * query.limit;
    const [tickets, total] = await Promise.all([
      ticketRepository.findMany(where, skip, query.limit),
      ticketRepository.count(where),
    ]);

    return {
      tickets,
      meta: createPaginationMeta(query.page, query.limit, total),
    };
  },

  async getTicketById(id: string, user: AuthUser) {
    const ticket = await ticketRepository.findById(id);
    if (!ticket) {
      throw new ApiError(StatusCodes.NOT_FOUND, "Ticket not found");
    }
    assertTicketAccess(ticket, user);
    return {
      ...ticket,
      allowedTransitions: getAllowedTransitions(ticket.status),
    };
  },

  async updateTicket(id: string, payload: UpdateTicketBody, user: AuthUser) {
    if (!isStaff(user.role)) {
      throw new ApiError(StatusCodes.FORBIDDEN, "Only agents can update ticket fields");
    }
    const ticket = await ticketRepository.findById(id);
    if (!ticket) {
      throw new ApiError(StatusCodes.NOT_FOUND, "Ticket not found");
    }
    return ticketRepository.updateById(id, payload);
  },

  async updateTicketStatus(
    id: string,
    payload: UpdateTicketStatusBody,
    user: AuthUser,
  ) {
    if (!isStaff(user.role)) {
      throw new ApiError(StatusCodes.FORBIDDEN, "Only agents can change ticket status");
    }
    const ticket = await ticketRepository.findById(id);
    if (!ticket) {
      throw new ApiError(StatusCodes.NOT_FOUND, "Ticket not found");
    }
    assertTransition(ticket.status, payload.status);
    return ticketRepository.updateStatus(id, payload.status);
  },

  async listComments(ticketId: string, user: AuthUser) {
    const ticket = await ticketRepository.findById(ticketId);
    if (!ticket) {
      throw new ApiError(StatusCodes.NOT_FOUND, "Ticket not found");
    }
    assertTicketAccess(ticket, user);
    return ticketRepository.findComments(ticketId);
  },

  async addComment(ticketId: string, payload: CreateCommentBody, user: AuthUser) {
    const ticket = await ticketRepository.findById(ticketId);
    if (!ticket) {
      throw new ApiError(StatusCodes.NOT_FOUND, "Ticket not found");
    }
    assertTicketAccess(ticket, user);
    return ticketRepository.createComment(ticketId, payload.message, user.id);
  },
};
