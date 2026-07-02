"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { User } from "@/types";
import { Button } from "@/components/ui/Button";
import styles from "./AppShell.module.css";

type NavItem = {
  href: string;
  label: string;
  icon: string;
  testId?: string;
  adminOnly?: boolean;
};

const NAV_ITEMS: NavItem[] = [
  { href: "/tickets", label: "Tickets", icon: "◫" },
  { href: "/tickets/new", label: "New ticket", icon: "+" },
  { href: "/users", label: "Users", icon: "◎", testId: "nav-users", adminOnly: true },
];

type AppShellProps = {
  user: User | null;
  loading?: boolean;
  onLogout: () => void;
  children: ReactNode;
  staffHint?: boolean;
};

export function AppShell({ user, loading, onLogout, children, staffHint }: AppShellProps) {
  const pathname = usePathname();

  if (loading) {
    return <div className={styles.loading}>Loading…</div>;
  }

  const isActive = (href: string) => {
    if (href === "/tickets") {
      return pathname === "/tickets" || (pathname.startsWith("/tickets/") && pathname !== "/tickets/new");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <Link href="/tickets" className={styles.brandLink}>
            <span className={styles.logo} aria-hidden="true">
              S
            </span>
            <span className={styles.brandName}>Support Tickets</span>
          </Link>
        </div>

        <nav className={styles.nav} aria-label="Main navigation">
          {NAV_ITEMS.filter((item) => !item.adminOnly || user?.role === "ADMIN").map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={[styles.navLink, isActive(item.href) ? styles.navLinkActive : ""]
                .filter(Boolean)
                .join(" ")}
              data-testid={item.testId}
            >
              <span className={styles.navIcon} aria-hidden="true">
                {item.icon}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.footer}>
          {user && (
            <div className={styles.userCard}>
              <div className={styles.userInfo}>
                <span className={styles.userName}>{user.name}</span>
                <span className={styles.userRole}>{user.role.toLowerCase()}</span>
              </div>
              <Button variant="secondary" size="sm" fullWidth onClick={onLogout}>
                Sign out
              </Button>
            </div>
          )}
        </div>
      </aside>

      <div className={styles.main}>
        <main className={styles.content}>
          {user && staffHint !== undefined && (
            <input type="hidden" data-staff={staffHint ? "1" : "0"} id="user-role-hint" />
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
