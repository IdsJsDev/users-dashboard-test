"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";
import type { SortKey, SortOrder } from "@/features/users-dashboard/model/user";
import {
  DEFAULT_ORDER,
  DEFAULT_PAGE_SIZE,
  DEFAULT_SORT_BY,
  PAGE_SIZES,
  SORT_KEYS,
  SORT_ORDERS,
} from "../utils/constants";

export type DirectoryUrlState = {
  page: number;
  pageSize: number;
  search: string;
  sortBy: SortKey;
  order: SortOrder;
};

export type DirectoryUrlStateUpdater = (
  updates: Partial<DirectoryUrlState>,
) => void;

function parsePositiveInteger(value: string | null, fallback: number) {
  const parsed = Number(value);

  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

function parsePageSize(value: string | null) {
  const parsed = parsePositiveInteger(value, DEFAULT_PAGE_SIZE);

  return PAGE_SIZES.some((size) => size === parsed)
    ? parsed
    : DEFAULT_PAGE_SIZE;
}

function parseSortBy(value: string | null): SortKey {
  return SORT_KEYS.some((sortKey) => sortKey === value)
    ? (value as SortKey)
    : DEFAULT_SORT_BY;
}

function parseOrder(value: string | null): SortOrder {
  return SORT_ORDERS.some((sortOrder) => sortOrder === value)
    ? (value as SortOrder)
    : DEFAULT_ORDER;
}

export function getDirectoryStateFromParams(
  searchParams: URLSearchParams,
): DirectoryUrlState {
  const search = searchParams.get("q") ?? "";

  return {
    page: parsePositiveInteger(searchParams.get("page"), 1),
    pageSize: parsePageSize(searchParams.get("pageSize")),
    search,
    sortBy: parseSortBy(searchParams.get("sortBy")),
    order: parseOrder(searchParams.get("order")),
  };
}

export function useDirectoryUrlState() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const state = useMemo(
    () => getDirectoryStateFromParams(new URLSearchParams(searchParams)),
    [searchParams],
  );

  const replaceParams = useCallback(
    (updates: Partial<DirectoryUrlState>) => {
      const nextState = {
        ...state,
        ...updates,
      };
      const nextParams = new URLSearchParams(searchParams);

      nextParams.set("page", String(nextState.page));
      nextParams.set("pageSize", String(nextState.pageSize));
      nextParams.set("sortBy", nextState.sortBy);
      nextParams.set("order", nextState.order);

      if (nextState.search.trim()) {
        nextParams.set("q", nextState.search.trim());
      } else {
        nextParams.delete("q");
      }

      const nextSearch = nextParams.toString();
      const currentSearch = searchParams.toString();

      if (nextSearch !== currentSearch) {
        router.replace(`${pathname}?${nextSearch}`, { scroll: false });
      }
    },
    [pathname, router, searchParams, state],
  );

  return {
    state,
    replaceParams,
  };
}
