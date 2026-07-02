"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { api } from "@/lib/api-client";
import type { User } from "@/types";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .me()
      .then(setUser)
      .catch(() => router.push("/login"))
      .finally(() => setLoading(false));
  }, [router]);

  const handleLogout = async () => {
    await api.logout();
    router.push("/login");
    router.refresh();
  };

  const isStaff = user?.role === "ADMIN" || user?.role === "AGENT";

  return (
    <AppShell
      user={user}
      loading={loading}
      onLogout={() => void handleLogout()}
      staffHint={user ? isStaff : undefined}
    >
      {children}
    </AppShell>
  );
}
