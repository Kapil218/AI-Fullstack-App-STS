"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Field, Input, Select } from "@/components/ui/Input";
import { PageHeader } from "@/components/ui/PageHeader";
import { Pagination } from "@/components/ui/Pagination";
import { SkeletonList } from "@/components/ui/Skeleton";
import { roleTone } from "@/lib/badge-utils";
import { api, ApiClientError } from "@/lib/api-client";
import type { PaginatedMeta, User, UserRole } from "@/types";
import styles from "./users.module.css";

const ROLES: UserRole[] = ["ADMIN", "AGENT", "USER"];
const PAGE_SIZE = 10;

type UserFormState = {
  name: string;
  email: string;
  password: string;
  role: UserRole;
};

const emptyForm = (): UserFormState => ({
  name: "",
  email: "",
  password: "",
  role: "USER",
});

export default function UsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [meta, setMeta] = useState<PaginatedMeta | null>(null);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<UserRole | "">("");
  const [page, setPage] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<UserFormState>(emptyForm());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .me()
      .then((me) => {
        if (me.role !== "ADMIN") router.replace("/tickets");
      })
      .catch(() => router.replace("/login"));
  }, [router]);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await api.listUsers({
        search: search || undefined,
        role: roleFilter || undefined,
        page,
        limit: PAGE_SIZE,
      });
      setUsers(result.users);
      setMeta(result.meta);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to load users");
    } finally {
      setLoading(false);
    }
  }, [search, roleFilter, page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadUsers();
    }, 300);
    return () => clearTimeout(timer);
  }, [loadUsers]);

  useEffect(() => {
    setPage(1);
  }, [search, roleFilter]);

  const resetForm = () => {
    setForm(emptyForm());
    setEditingId(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      if (editingId) {
        const payload: Record<string, string> = {
          name: form.name,
          email: form.email,
          role: form.role,
        };
        if (form.password) payload.password = form.password;
        await api.updateUser(editingId, payload);
      } else {
        await api.createUser(form);
      }
      resetForm();
      await loadUsers();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (user: User) => {
    setEditingId(user.id);
    setForm({
      name: user.name,
      email: user.email,
      password: "",
      role: user.role,
    });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this user?")) return;
    setError(null);
    try {
      await api.deleteUser(id);
      if (editingId === id) resetForm();
      await loadUsers();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Delete failed");
    }
  };

  return (
    <div className={styles.page} data-testid="users-page">
      <PageHeader
        title="User management"
        description="Create and manage team accounts"
      />

      {error && <Alert variant="error">{error}</Alert>}

      <div className={styles.layout}>
        <Card>
          <form className={styles.formGrid} onSubmit={handleSubmit} data-testid="user-form">
            <CardHeader
              title={editingId ? "Edit user" : "Create user"}
              description={editingId ? "Update account details" : "Add a new team member"}
            />
            <Field label="Name">
              <Input
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                required
                data-testid="user-name"
              />
            </Field>
            <Field label="Email">
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                required
                data-testid="user-email"
              />
            </Field>
            <Field label="Password" hint={editingId ? "(leave blank to keep current)" : undefined}>
              <Input
                type="password"
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                required={!editingId}
                minLength={8}
                data-testid="user-password"
              />
            </Field>
            <Field label="Role">
              <Select
                value={form.role}
                onChange={(e) => setForm((f) => ({ ...f, role: e.target.value as UserRole }))}
                data-testid="user-role"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </Select>
            </Field>
            <div className={styles.formActions}>
              <Button type="submit" disabled={saving} data-testid="user-save">
                {saving ? "Saving…" : editingId ? "Update user" : "Create user"}
              </Button>
              {editingId && (
                <Button type="button" variant="ghost" onClick={resetForm}>
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </Card>

        <div>
          <div className={styles.filters}>
            <Input
              type="search"
              placeholder="Search name or email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-testid="user-search"
              aria-label="Search users"
            />
            <Select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as UserRole | "")}
              data-testid="user-role-filter"
              aria-label="Filter by role"
            >
              <option value="">All roles</option>
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
          </div>

          {loading ? (
            <SkeletonList count={3} />
          ) : users.length === 0 ? (
            <Card>
              <EmptyState icon="◎" title="No users found" description="Try a different search or filter." />
            </Card>
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table} data-testid="users-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <Badge tone={roleTone(user.role)}>{user.role}</Badge>
                      </td>
                      <td>
                        <div className={styles.rowActions}>
                          <Button variant="secondary" size="sm" onClick={() => startEdit(user)}>
                            Edit
                          </Button>
                          <Button variant="danger" size="sm" onClick={() => void handleDelete(user.id)}>
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {meta && <Pagination meta={meta} page={page} onPageChange={setPage} />}
        </div>
      </div>
    </div>
  );
}
