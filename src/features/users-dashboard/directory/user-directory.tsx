import type { UsersDashboardState } from "../types";
import { EmptyState } from "./empty-state/empty-state";
import { Pagination } from "./pagination/pagination";
import { UsersTable } from "./table/users-table";
import { DirectoryToolbar } from "./toolbar/directory-toolbar";
import styles from "./user-directory.module.css";

type UserDirectoryProps = {
  dashboard: UsersDashboardState;
};

export function UserDirectory({ dashboard }: UserDirectoryProps) {
  const { query, filters, pagination, status, actions } = dashboard;

  const isEmpty =
    !query.isLoading && !query.isPlaceholderData && query.users.length === 0;

  return (
    <div className={styles.panel}>
      <DirectoryToolbar
        search={filters.search}
        sortBy={filters.sortBy}
        order={filters.order}
        onSearchChange={actions.setSearch}
        onSortChange={actions.setSortBy}
        onOrderChange={actions.setOrder}
      />

      {query.isError ? (
        <EmptyState
          title={status.errorMessage ?? "Could not load users"}
          message="Check the connection and try again."
          actionLabel={status.onRetry ? "Retry" : undefined}
          role="alert"
          onAction={status.onRetry ?? undefined}
        />
      ) : isEmpty ? (
        <EmptyState title="No users found" message="Try another search query." />
      ) : (
        <>
          <UsersTable
            users={query.users}
            isLoading={query.isLoading}
            isUpdating={query.isPlaceholderData}
            pageSize={pagination.pageSize}
          />

          <Pagination
            page={pagination.page}
            pageSize={pagination.pageSize}
            totalPages={pagination.totalPages}
            isFetching={pagination.isFetching}
            onPageChange={actions.setPage}
            onPageSizeChange={actions.setPageSize}
          />
        </>
      )}
    </div>
  );
}
