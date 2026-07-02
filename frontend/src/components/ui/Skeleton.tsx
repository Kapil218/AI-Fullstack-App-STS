import styles from "./Skeleton.module.css";

type SkeletonProps = {
  variant?: "text" | "title" | "card";
  className?: string;
};

export function Skeleton({ variant = "text", className }: SkeletonProps) {
  return (
    <div
      className={[styles.skeleton, styles[variant], className ?? ""].filter(Boolean).join(" ")}
      aria-hidden="true"
    />
  );
}

export function SkeletonList({ count = 3 }: { count?: number }) {
  return (
    <div className={styles.list} aria-label="Loading" role="status">
      {Array.from({ length: count }, (_, i) => (
        <Skeleton key={i} variant="card" />
      ))}
    </div>
  );
}
