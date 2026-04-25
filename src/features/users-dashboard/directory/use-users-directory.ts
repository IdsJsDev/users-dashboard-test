"use client";

import { useCallback } from "react";
import { usePagination } from "@/hooks";
import { useUsersQuery } from "../api";
import type { SortKey, SortOrder, User } from "@/features/users-dashboard/model/user";
import type { UsersDashboardState } from "../types";
import { useDirectorySearch } from "./use-directory-search";
import { useDirectoryUrlState } from "./use-directory-url-state";

const EMPTY_USERS: User[] = [];

export function useUsersDirectory(): UsersDashboardState {
  const { state: urlState, replaceParams } = useDirectoryUrlState();
  const { page, pageSize, search: appliedSearch, sortBy, order } = urlState;
  const { search, setSearch } = useDirectorySearch({
    appliedSearch,
    replaceParams,
  });

  const usersQuery = useUsersQuery({
    page,
    limit: pageSize,
    search: appliedSearch,
    sortBy,
    order,
  });
  const { refetch } = usersQuery;
  const users = usersQuery.data?.users ?? EMPTY_USERS;
  const total = usersQuery.data?.total ?? 0;
  const {
    totalPages,
    setPage: handlePage,
    setPageSize: handlePageSize,
  } = usePagination({
    page,
    pageSize,
    total,
    hasData: Boolean(usersQuery.data),
    onChange: replaceParams,
  });

  const handleSort = useCallback(
    (value: SortKey) => {
      replaceParams({
        page: 1,
        sortBy: value,
      });
    },
    [replaceParams],
  );

  const handleOrder = useCallback(
    (value: SortOrder) => {
      replaceParams({
        page: 1,
        order: value,
      });
    },
    [replaceParams],
  );

  const handleRetry = useCallback(() => {
    void refetch();
  }, [refetch]);

  return {
    filters: {
      search,
      sortBy,
      order,
    },
    pagination: {
      page,
      pageSize,
      totalPages,
      isFetching: usersQuery.isFetching,
    },
    query: {
      users,
      isError: usersQuery.isError,
      isLoading: usersQuery.isLoading,
      isPlaceholderData: usersQuery.isPlaceholderData,
    },
    status: {
      errorMessage: usersQuery.isError ? "Could not load users" : null,
      isRefreshing:
        !usersQuery.isError && !usersQuery.isLoading && usersQuery.isFetching,
      onRetry: usersQuery.isError ? handleRetry : null,
    },
    actions: {
      setPage: handlePage,
      setSearch,
      setSortBy: handleSort,
      setOrder: handleOrder,
      setPageSize: handlePageSize,
    },
  };
}
