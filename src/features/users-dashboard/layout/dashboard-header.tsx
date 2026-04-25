import type { UserDirectoryStatus } from "../types";
import styles from "./dashboard-header.module.css";

type DashboardHeaderProps = {
  status: Pick<UserDirectoryStatus, "isRefreshing">;
};

export function DashboardHeader({ status }: DashboardHeaderProps) {
  return (
    <header className={styles.header}>
      <div>
        <h1>Users</h1>
      </div>
      {status.isRefreshing ? (
        <span className={styles.fetching}>Refreshing</span>
      ) : null}
    </header>
  );
}
