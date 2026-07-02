import type { z } from "zod";
import type {
  createTicketBodySchema,
  updateTicketBodySchema,
  updateTicketStatusBodySchema,
  listTicketsQuerySchema,
  ticketParamsSchema,
  createCommentBodySchema,
} from "../validators/ticket.validators.js";

export type CreateTicketBody = z.infer<typeof createTicketBodySchema>;
export type UpdateTicketBody = z.infer<typeof updateTicketBodySchema>;
export type UpdateTicketStatusBody = z.infer<typeof updateTicketStatusBodySchema>;
export type ListTicketsQuery = z.infer<typeof listTicketsQuerySchema>;
export type TicketParams = z.infer<typeof ticketParamsSchema>;
export type CreateCommentBody = z.infer<typeof createCommentBodySchema>;
