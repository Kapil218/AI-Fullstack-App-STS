import type { ReactNode } from "react";
import styles from "./Alert.module.css";

type AlertVariant = "error" | "warning" | "success";

type AlertProps = {
  variant: AlertVariant;
  children: ReactNode;
  className?: string;
};

const icons: Record<AlertVariant, string> = {
  error: "✕",
  warning: "⚠",
  success: "✓",
};

export function Alert({ variant, children, className }: AlertProps) {
  return (
    <div
      role="alert"
      className={[styles.alert, styles[variant], className ?? ""].filter(Boolean).join(" ")}
    >
      <span className={styles.icon} aria-hidden="true">
        {icons[variant]}
      </span>
      <div className={styles.message}>{children}</div>
    </div>
  );
}
