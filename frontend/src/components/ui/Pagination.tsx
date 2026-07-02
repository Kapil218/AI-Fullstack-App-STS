import type { PaginatedMeta } from "@/types";
import { Button } from "./Button";
import styles from "./Pagination.module.css";

type PaginationProps = {
  meta: PaginatedMeta;
  page: number;
  onPageChange: (page: number) => void;
  "data-testid"?: string;
};

export function Pagination({ meta, page, onPageChange, "data-testid": testId }: PaginationProps) {
  if (meta.totalPages <= 1) return null;

  return (
    <nav className={styles.pagination} aria-label="Pagination" data-testid={testId}>
      <Button
        variant="secondary"
        size="sm"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Previous
      </Button>
      <span className={styles.info}>
        Page {meta.page} of {meta.totalPages}
        {meta.total > 0 && ` · ${meta.total} total`}
      </span>
      <Button
        variant="secondary"
        size="sm"
        disabled={page >= meta.totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </Button>
    </nav>
  );
}
