import type { ReactNode } from "react";
import type { BadgeTone } from "@/lib/badge-utils";
import styles from "./Badge.module.css";

type BadgeProps = {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
};

export function Badge({ tone = "neutral", children, className }: BadgeProps) {
  return (
    <span className={[styles.badge, styles[tone], className ?? ""].filter(Boolean).join(" ")}>
      {children}
    </span>
  );
}
