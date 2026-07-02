export type UserRole = "ADMIN" | "AGENT" | "USER";

export type TicketStatus =
  | "OPEN"
  | "IN_PROGRESS"
  | "RESOLVED"
  | "CLOSED"
  | "CANCELLED";

export type TicketPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

export type Ticket = {
  id: string;
  title: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  assignedToId: string | null;
  createdById: string;
  createdAt: string;
  updatedAt: string;
  createdBy: User;
  assignedTo: User | null;
  comments?: Comment[];
  allowedTransitions?: TicketStatus[];
};

export type Comment = {
  id: string;
  ticketId: string;
  message: string;
  createdById: string;
  createdAt: string;
  createdBy: User;
};

export type ApiResponse<T> = {
  statusCode: number;
  data: T;
  message: string;
  success: boolean;
};

export type PaginatedMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type PaginatedUsers = {
  users: User[];
  meta: PaginatedMeta;
};

export type PaginatedTickets = {
  tickets: Ticket[];
  meta: PaginatedMeta;
};

export type ListTicketsParams = {
  search?: string;
  status?: string;
  priority?: string;
  assignedToId?: string;
  page?: number;
  limit?: number;
};

export type ListUsersParams = {
  search?: string;
  role?: UserRole;
  page?: number;
  limit?: number;
};

export type CreateUserInput = {
  name: string;
  email: string;
  password: string;
  role: UserRole;
};

export type UpdateUserInput = Partial<CreateUserInput>;

export const STATUS_LABELS: Record<TicketStatus, string> = {
  OPEN: "Open",
  IN_PROGRESS: "In Progress",
  RESOLVED: "Resolved",
  CLOSED: "Closed",
  CANCELLED: "Cancelled",
};

export const ALLOWED_TRANSITIONS: Record<TicketStatus, TicketStatus[]> = {
  OPEN: ["IN_PROGRESS", "CANCELLED"],
  IN_PROGRESS: ["RESOLVED", "CANCELLED"],
  RESOLVED: ["CLOSED"],
  CLOSED: [],
  CANCELLED: [],
};
