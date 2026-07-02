import type { TicketStatus } from "@prisma/client";
import { StatusCodes } from "http-status-codes";
import { ApiError } from "../../../utils/ApiError.js";

const ALLOWED_TRANSITIONS: Record<TicketStatus, TicketStatus[]> = {
  OPEN: ["IN_PROGRESS", "CANCELLED"],
  IN_PROGRESS: ["RESOLVED", "CANCELLED"],
  RESOLVED: ["CLOSED"],
  CLOSED: [],
  CANCELLED: [],
};

export const canTransition = (
  from: TicketStatus,
  to: TicketStatus,
): boolean => {
  return ALLOWED_TRANSITIONS[from]?.includes(to) ?? false;
};

export const getAllowedTransitions = (from: TicketStatus): TicketStatus[] => {
  return ALLOWED_TRANSITIONS[from] ?? [];
};

export const assertTransition = (from: TicketStatus, to: TicketStatus): void => {
  if (!canTransition(from, to)) {
    throw new ApiError(
      StatusCodes.CONFLICT,
      `Cannot transition from ${from} to ${to}`,
    );
  }
};
