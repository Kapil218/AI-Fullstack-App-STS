import type {
  ApiResponse,
  CreateUserInput,
  ListTicketsParams,
  ListUsersParams,
  PaginatedTickets,
  PaginatedUsers,
  UpdateUserInput,
  User,
} from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export class ApiClientError extends Error {
  statusCode: number;
  data: unknown;

  constructor(statusCode: number, message: string, data: unknown = null) {
    super(message);
    this.statusCode = statusCode;
    this.data = data;
  }
}

async function parseResponse<T>(res: Response): Promise<T> {
  const body = (await res.json()) as ApiResponse<T>;

  if (!res.ok || !body.success) {
    throw new ApiClientError(
      body.statusCode ?? res.status,
      body.message ?? "Request failed",
      body.data,
    );
  }

  return body.data;
}

function buildQuery(params: Record<string, string | number | undefined>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") {
      search.set(key, String(value));
    }
  }
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
  });

  return parseResponse<T>(res);
}

export const api = {
  login: (email: string, password: string) =>
    apiFetch<{ user: User }>("/api/v1/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  logout: () =>
    apiFetch<null>("/api/v1/auth/logout", { method: "POST" }),

  me: () => apiFetch<User>("/api/v1/auth/me"),

  listTickets: (params: ListTicketsParams = {}) =>
    apiFetch<PaginatedTickets>(
      `/api/v1/tickets${buildQuery({
        search: params.search,
        status: params.status,
        priority: params.priority,
        assignedToId: params.assignedToId,
        page: params.page,
        limit: params.limit,
      })}`,
    ),

  getTicket: (id: string) =>
    apiFetch<import("@/types").Ticket>(`/api/v1/tickets/${id}`),

  createTicket: (data: {
    title: string;
    description: string;
    priority: string;
  }) =>
    apiFetch<import("@/types").Ticket>("/api/v1/tickets", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  updateTicket: (
    id: string,
    data: Partial<{
      title: string;
      description: string;
      priority: string;
      assignedToId: string | null;
    }>,
  ) =>
    apiFetch<import("@/types").Ticket>(`/api/v1/tickets/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  updateTicketStatus: (id: string, status: string) =>
    apiFetch<import("@/types").Ticket>(`/api/v1/tickets/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),

  addComment: (ticketId: string, message: string) =>
    apiFetch<import("@/types").Comment>(
      `/api/v1/tickets/${ticketId}/comments`,
      {
        method: "POST",
        body: JSON.stringify({ message }),
      },
    ),

  listUsers: (params: ListUsersParams = {}) =>
    apiFetch<PaginatedUsers>(
      `/api/v1/users${buildQuery({
        search: params.search,
        role: params.role,
        page: params.page,
        limit: params.limit,
      })}`,
    ),

  getUser: (id: string) => apiFetch<User>(`/api/v1/users/${id}`),

  createUser: (data: CreateUserInput) =>
    apiFetch<User>("/api/v1/users", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  updateUser: (id: string, data: UpdateUserInput) =>
    apiFetch<User>(`/api/v1/users/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  deleteUser: (id: string) =>
    apiFetch<null>(`/api/v1/users/${id}`, { method: "DELETE" }),
};
