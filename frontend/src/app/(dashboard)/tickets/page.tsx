"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Input, Select } from "@/components/ui/Input";
import { PageHeader } from "@/components/ui/PageHeader";
import { Pagination } from "@/components/ui/Pagination";
import { SkeletonList } from "@/components/ui/Skeleton";
import { formatPriority, priorityTone, statusTone } from "@/lib/badge-utils";
import { api, ApiClientError } from "@/lib/api-client";
import type { PaginatedMeta, Ticket, TicketPriority, TicketStatus, User } from "@/types";
import { STATUS_LABELS } from "@/types";
import styles from "./tickets.module.css";

const STATUSES: TicketStatus[] = [
  "OPEN",
  "IN_PROGRESS",
  "RESOLVED",
  "CLOSED",
  "CANCELLED",
];

const PRIORITIES: TicketPriority[] = ["LOW", "MEDIUM", "HIGH", "URGENT"];

const PAGE_SIZE = 10;

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [meta, setMeta] = useState<PaginatedMeta | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [assignedToId, setAssignedToId] = useState("");
  const [page, setPage] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .listUsers({ limit: 100 })
      .then((result) => setUsers(result.users))
      .catch(() => setUsers([]));
  }, []);

  const loadTickets = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await api.listTickets({
        search: search || undefined,
        status: status || undefined,
        priority: priority || undefined,
        assignedToId: assignedToId || undefined,
        page,
        limit: PAGE_SIZE,
      });
      setTickets(result.tickets);
      setMeta(result.meta);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to load tickets");
    } finally {
      setLoading(false);
    }
  }, [search, status, priority, assignedToId, page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadTickets();
    }, 300);
    return () => clearTimeout(timer);
  }, [loadTickets]);

  useEffect(() => {
    setPage(1);
  }, [search, status, priority, assignedToId]);

  return (
    <div data-testid="tickets-page">
      <PageHeader
        title="Tickets"
        description="Search, filter, and manage support requests"
        actions={
          <Button href="/tickets/new" data-testid="new-ticket-link">
            New ticket
          </Button>
        }
      />

      <div className={styles.filters}>
        <Input
          type="search"
          placeholder="Search title or description…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          data-testid="ticket-search"
          aria-label="Search tickets"
        />
        <Select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          data-testid="status-filter"
          aria-label="Filter by status"
        >
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </Select>
        <Select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          data-testid="priority-filter"
          aria-label="Filter by priority"
        >
          <option value="">All priorities</option>
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {formatPriority(p)}
            </option>
          ))}
        </Select>
        <Select
          value={assignedToId}
          onChange={(e) => setAssignedToId(e.target.value)}
          data-testid="assignee-filter"
          aria-label="Filter by assignee"
        >
          <option value="">All assignees</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name}
            </option>
          ))}
        </Select>
      </div>

      {error && <Alert variant="error">{error}</Alert>}

      {loading ? (
        <SkeletonList count={4} />
      ) : tickets.length === 0 ? (
        <Card>
          <EmptyState
            icon="◫"
            title="No tickets found"
            description="Try adjusting your filters or create a new support request."
            action={<Button href="/tickets/new">Create ticket</Button>}
          />
        </Card>
      ) : (
        <div className={styles.list}>
          {tickets.map((ticket) => (
            <Card key={ticket.id} as="article" interactive padding="md" className={styles.ticketCard}>
              <h2 className={styles.ticketTitle}>
                <Link href={`/tickets/${ticket.id}`}>{ticket.title}</Link>
              </h2>
              <div className={styles.ticketMeta}>
                <Badge tone={statusTone(ticket.status)}>{STATUS_LABELS[ticket.status]}</Badge>
                <Badge tone={priorityTone(ticket.priority)}>{formatPriority(ticket.priority)}</Badge>
                <span>{ticket.createdBy.name}</span>
                {ticket.assignedTo && (
                  <>
                    <span className={styles.metaDot}>·</span>
                    <span>→ {ticket.assignedTo.name}</span>
                  </>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {meta && (
        <Pagination
          meta={meta}
          page={page}
          onPageChange={setPage}
          data-testid="ticket-pagination"
        />
      )}
    </div>
  );
}
