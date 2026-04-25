import { Button } from "@/components/ui";
import styles from "./empty-state.module.css";

type EmptyStateProps = {
  title: string;
  message: string;
  actionLabel?: string;
  role?: "alert";
  onAction?: () => void;
};

export function EmptyState({
  title,
  message,
  actionLabel,
  role,
  onAction,
}: EmptyStateProps) {
  return (
    <div className={styles.emptyState} role={role}>
      <strong>{title}</strong>
      <span>{message}</span>
      {actionLabel && onAction ? (
        <Button onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
