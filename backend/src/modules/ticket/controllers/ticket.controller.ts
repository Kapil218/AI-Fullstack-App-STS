import type { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { ApiResponse } from "../../../utils/ApiResponse.js";
import { asyncHandler } from "../../../utils/asyncHandler.js";
import { ticketService } from "../services/ticket.service.js";
import type {
  CreateCommentBody,
  CreateTicketBody,
  ListTicketsQuery,
  TicketParams,
  UpdateTicketBody,
  UpdateTicketStatusBody,
} from "../types/ticket.types.js";

export const createTicket = asyncHandler(async (req: Request, res: Response) => {
  const payload = req.body as CreateTicketBody;
  const ticket = await ticketService.createTicket(payload, req.user!);
  return res
    .status(StatusCodes.CREATED)
    .json(new ApiResponse(StatusCodes.CREATED, ticket, "Ticket created successfully"));
});

export const listTickets = asyncHandler(async (req: Request, res: Response) => {
  const query = (res.locals.validatedQuery ?? req.query) as ListTicketsQuery;
  const result = await ticketService.listTickets(query, req.user!);
  return res
    .status(StatusCodes.OK)
    .json(new ApiResponse(StatusCodes.OK, result, "Tickets fetched successfully"));
});

export const getTicketById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params as TicketParams;
  const ticket = await ticketService.getTicketById(id, req.user!);
  return res
    .status(StatusCodes.OK)
    .json(new ApiResponse(StatusCodes.OK, ticket, "Ticket fetched successfully"));
});

export const updateTicket = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params as TicketParams;
  const payload = req.body as UpdateTicketBody;
  const ticket = await ticketService.updateTicket(id, payload, req.user!);
  return res
    .status(StatusCodes.OK)
    .json(new ApiResponse(StatusCodes.OK, ticket, "Ticket updated successfully"));
});

export const updateTicketStatus = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params as TicketParams;
  const payload = req.body as UpdateTicketStatusBody;
  const ticket = await ticketService.updateTicketStatus(id, payload, req.user!);
  return res
    .status(StatusCodes.OK)
    .json(new ApiResponse(StatusCodes.OK, ticket, "Ticket status updated successfully"));
});

export const listComments = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params as TicketParams;
  const comments = await ticketService.listComments(id, req.user!);
  return res
    .status(StatusCodes.OK)
    .json(new ApiResponse(StatusCodes.OK, comments, "Comments fetched successfully"));
});

export const addComment = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params as TicketParams;
  const payload = req.body as CreateCommentBody;
  const comment = await ticketService.addComment(id, payload, req.user!);
  return res
    .status(StatusCodes.CREATED)
    .json(new ApiResponse(StatusCodes.CREATED, comment, "Comment added successfully"));
});
