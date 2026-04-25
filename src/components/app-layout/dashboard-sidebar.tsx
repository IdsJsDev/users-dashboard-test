"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { APP_NAV_ITEMS } from "@/config";
import styles from "./app-layout.module.css";

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar} aria-label="Workspace navigation">
      <div className={styles.brand}>
        <span className={styles.brandMark}>UD</span>
        <div>
          <strong>Users Dashboard</strong>
          <span>User directory</span>
        </div>
      </div>

      <nav className={styles.nav}>
        {APP_NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              aria-current={isActive ? "page" : undefined}
              className={isActive ? styles.navActive : undefined}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
