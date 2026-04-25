import { DashboardSidebar } from "./dashboard-sidebar";
import styles from "./app-layout.module.css";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <main className={styles.shell}>
      <DashboardSidebar />
      <section className={styles.workspace}>{children}</section>
    </main>
  );
}
