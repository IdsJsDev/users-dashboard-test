import type { User } from "@/features/users-dashboard/model/user";
import { formatRole, getFullName, getInitials } from "../../utils/user-formatters";
import styles from "./users-table.module.css";

type UsersTableProps = {
  users: User[];
  isLoading: boolean;
  isUpdating: boolean;
  pageSize: number;
};

export function UsersTable({
  users,
  isLoading,
  isUpdating,
  pageSize,
}: UsersTableProps) {
  const tableClassName = [styles.table, isUpdating ? styles.updating : null]
    .filter(Boolean)
    .join(" ");
  const showSkeletonRows = isLoading || (isUpdating && users.length === 0);

  return (
    <div className={styles.tableWrap} aria-busy={isLoading || isUpdating}>
      <table className={tableClassName}>
        <thead>
          <tr>
            <th>User</th>
            <th>Role</th>
            <th>Company</th>
            <th>Location</th>
            <th>Age</th>
          </tr>
        </thead>
        <tbody>
          {showSkeletonRows
            ? Array.from({ length: pageSize }, (_, index) => (
                <tr className={styles.skeletonRow} key={index}>
                  <td colSpan={5}>
                    <span />
                  </td>
                </tr>
              ))
            : users.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className={styles.userCell}>
                      <span className={styles.avatar}>{getInitials(user)}</span>
                      <span>
                        <strong>{getFullName(user)}</strong>
                        <small>{user.email}</small>
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className={`${styles.role} ${styles[user.role]}`}>
                      {formatRole(user.role)}
                    </span>
                  </td>
                  <td>
                    <strong>{user.company.department}</strong>
                    <small>{user.company.name}</small>
                  </td>
                  <td>
                    {user.address.city}, {user.address.stateCode}
                  </td>
                  <td>{user.age}</td>
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  );
}
