"use client";

import { useParams } from "next/navigation";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { Field, Input, Select, Textarea } from "@/components/ui/Input";
import { BackLink } from "@/components/ui/PageHeader";
import { SkeletonList } from "@/components/ui/Skeleton";
import { formatPriority, priorityTone, statusTone } from "@/lib/badge-utils";
import { api, ApiClientError } from "@/lib/api-client";
import type { Comment, Ticket, TicketPriority, TicketStatus, User } from "@/types";
import { ALLOWED_TRANSITIONS, STATUS_LABELS } from "@/types";
import styles from "./detail.module.css";

export default function TicketDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [conflictError, setConflictError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusLoading, setStatusLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TicketPriority>("MEDIUM");
  const [commentText, setCommentText] = useState("");

  const isStaff = user?.role === "ADMIN" || user?.role === "AGENT";

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [me, ticketData] = await Promise.all([api.me(), api.getTicket(id)]);
      setUser(me as User);
      setTicket(ticketData);
      setTitle(ticketData.title);
      setDescription(ticketData.description);
      setPriority(ticketData.priority);
      setComments(ticketData.comments ?? []);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to load ticket");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!isStaff) return;
    setSaving(true);
    setError(null);
    try {
      const updated = await api.updateTicket(id, { title, description, priority });
      setTicket(updated);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Update failed");
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (newStatus: TicketStatus) => {
    if (!ticket || !isStaff) return;
    setStatusLoading(true);
    setConflictError(null);
    setError(null);
    try {
      const updated = await api.updateTicketStatus(id, newStatus);
      setTicket(updated);
    } catch (err) {
      if (err instanceof ApiClientError && err.statusCode === 409) {
        setConflictError(err.message);
      } else {
        setError(err instanceof ApiClientError ? err.message : "Status update failed");
      }
    } finally {
      setStatusLoading(false);
    }
  };

  const handleAddComment = async (e: FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setError(null);
    try {
      const comment = await api.addComment(id, commentText.trim());
      setComments((prev) => [...prev, comment]);
      setCommentText("");
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to add comment");
    }
  };

  if (loading) {
    return (
      <>
        <BackLink href="/tickets" label="Back to tickets" />
        <SkeletonList count={3} />
      </>
    );
  }

  if (!ticket) {
    return (
      <>
        <BackLink href="/tickets" label="Back to tickets" />
        <Alert variant="error">{error ?? "Ticket not found"}</Alert>
      </>
    );
  }

  const allowed =
    ticket.allowedTransitions ?? ALLOWED_TRANSITIONS[ticket.status] ?? [];

  return (
    <>
      <BackLink href="/tickets" label="Back to tickets" />

      <header className={styles.ticketHeader}>
        <h1 className={styles.ticketTitle}>{ticket.title}</h1>
        <div className={styles.ticketMeta}>
          <Badge tone={statusTone(ticket.status)}>{STATUS_LABELS[ticket.status]}</Badge>
          <Badge tone={priorityTone(ticket.priority)}>{formatPriority(ticket.priority)}</Badge>
          <span>Created by {ticket.createdBy.name}</span>
          {ticket.assignedTo && <span>Assigned to {ticket.assignedTo.name}</span>}
        </div>
      </header>

      {error && <Alert variant="error">{error}</Alert>}
      {conflictError && <Alert variant="warning">{conflictError}</Alert>}

      <div className={styles.grid}>
        <div className={styles.mainColumn}>
          <Card>
            <CardHeader title="Details" description="Ticket information and description" />
            {isStaff ? (
              <form className={styles.form} onSubmit={handleSave}>
                <Field label="Title">
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} required />
                </Field>
                <Field label="Description">
                  <Textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                </Field>
                <Field label="Priority">
                  <Select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as TicketPriority)}
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="URGENT">Urgent</option>
                  </Select>
                </Field>
                <div className={styles.formActions}>
                  <Button type="submit" disabled={saving}>
                    {saving ? "Saving…" : "Save changes"}
                  </Button>
                </div>
              </form>
            ) : (
              <p className={styles.readOnlyText}>{ticket.description}</p>
            )}
          </Card>

          <Card>
            <CardHeader title="Comments" description="Discussion thread for this ticket" />
            <div className={styles.comments}>
              {comments.length === 0 ? (
                <p className={styles.muted}>No comments yet.</p>
              ) : (
                comments.map((c) => (
                  <div key={c.id} className={styles.comment}>
                    <div className={styles.commentMeta}>
                      {c.createdBy.name} · {new Date(c.createdAt).toLocaleString()}
                    </div>
                    <p className={styles.commentBody}>{c.message}</p>
                  </div>
                ))
              )}
            </div>
            <form className={styles.form} onSubmit={handleAddComment}>
              <Field label="Add comment">
                <Textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  required
                  placeholder="Write a reply…"
                />
              </Field>
              <div className={styles.formActions}>
                <Button type="submit">Post comment</Button>
              </div>
            </form>
          </Card>
        </div>

        <aside className={styles.sidebar}>
          <Card>
            <CardHeader title="Status" description="Valid lifecycle transitions" />
            {isStaff ? (
              <div className={styles.statusActions}>
                {allowed.length === 0 ? (
                  <p className={styles.muted}>No further transitions available.</p>
                ) : (
                  allowed.map((s) => (
                    <Button
                      key={s}
                      variant="secondary"
                      size="sm"
                      disabled={statusLoading}
                      onClick={() => void handleStatusChange(s)}
                      data-testid={`status-${s}`}
                    >
                      → {STATUS_LABELS[s]}
                    </Button>
                  ))
                )}
              </div>
            ) : (
              <p className={styles.muted}>Only agents can change ticket status.</p>
            )}
          </Card>
        </aside>
      </div>
    </>
  );
}
