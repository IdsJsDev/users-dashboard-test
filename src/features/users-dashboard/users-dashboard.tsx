"use client";

import { UserDirectory } from "./directory/user-directory";
import { useUsersDirectory } from "./directory/use-users-directory";
import { DashboardHeader } from "./layout/dashboard-header";
import styles from "./users-dashboard.module.css";

export function UsersDashboard() {
  const dashboard = useUsersDirectory();

  return (
    <>
      <DashboardHeader status={dashboard.status} />

      <section className={styles.contentGrid}>
        <UserDirectory dashboard={dashboard} />
      </section>
    </>
  );
}
