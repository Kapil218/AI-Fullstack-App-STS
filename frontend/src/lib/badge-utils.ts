import type { TicketPriority, TicketStatus, UserRole } from "@/types";

export type BadgeTone = "neutral" | "info" | "warning" | "success" | "danger";

export const statusTone = (status: TicketStatus): BadgeTone => {
  const map: Record<TicketStatus, BadgeTone> = {
    OPEN: "info",
    IN_PROGRESS: "warning",
    RESOLVED: "success",
    CLOSED: "neutral",
    CANCELLED: "danger",
  };
  return map[status];
};

export const priorityTone = (priority: TicketPriority): BadgeTone => {
  const map: Record<TicketPriority, BadgeTone> = {
    LOW: "neutral",
    MEDIUM: "info",
    HIGH: "warning",
    URGENT: "danger",
  };
  return map[priority];
};

export const roleTone = (role: UserRole): BadgeTone => {
  const map: Record<UserRole, BadgeTone> = {
    ADMIN: "danger",
    AGENT: "info",
    USER: "neutral",
  };
  return map[role];
};

export const formatPriority = (priority: TicketPriority): string => {
  return priority.charAt(0) + priority.slice(1).toLowerCase();
};
