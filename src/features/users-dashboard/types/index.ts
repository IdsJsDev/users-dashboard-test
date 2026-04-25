import type { SortKey, SortOrder, User } from "@/features/users-dashboard/model/user";

export type UserDirectoryStatus = {
  isRefreshing: boolean;
  errorMessage: string | null;
  onRetry: (() => void) | null;
};

export type UserDirectoryFilters = {
  search: string;
  sortBy: SortKey;
  order: SortOrder;
};

export type UserDirectoryPagination = {
  page: number;
  pageSize: number;
  totalPages: number;
  isFetching: boolean;
};

export type UserDirectoryQuery = {
  users: User[];
  isError: boolean;
  isLoading: boolean;
  isPlaceholderData: boolean;
};

export type UserDirectoryActions = {
  setPage: (page: number) => void;
  setPageSize: (pageSize: number) => void;
  setSearch: (value: string) => void;
  setSortBy: (value: SortKey) => void;
  setOrder: (value: SortOrder) => void;
};

export type UsersDashboardState = {
  filters: UserDirectoryFilters;
  pagination: UserDirectoryPagination;
  query: UserDirectoryQuery;
  status: UserDirectoryStatus;
  actions: UserDirectoryActions;
};
