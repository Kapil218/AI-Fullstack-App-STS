import type { ReactNode } from "react";
import styles from "./Card.module.css";

type CardPadding = "sm" | "md" | "lg";

type CardProps = {
  children: ReactNode;
  padding?: CardPadding;
  interactive?: boolean;
  className?: string;
  as?: "div" | "article";
  "data-testid"?: string;
};

export function Card({
  children,
  padding = "md",
  interactive = false,
  className,
  as: Tag = "div",
  "data-testid": testId,
}: CardProps) {
  return (
    <Tag
      className={[
        styles.card,
        styles[`padding-${padding}`],
        interactive ? styles.interactive : "",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
      data-testid={testId}
    >
      {children}
    </Tag>
  );
}

type CardHeaderProps = {
  title: string;
  description?: string;
};

export function CardHeader({ title, description }: CardHeaderProps) {
  return (
    <div className={styles.header}>
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
