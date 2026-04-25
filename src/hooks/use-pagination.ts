"use client";

import { useCallback, useEffect } from "react";

type PaginationChange = {
  page?: number;
  pageSize?: number;
};

type UsePaginationParams = {
  page: number;
  pageSize: number;
  total: number;
  hasData?: boolean;
  onChange: (updates: PaginationChange) => void;
};

export function usePagination({
  page,
  pageSize,
  total,
  hasData = true,
  onChange,
}: UsePaginationParams) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  useEffect(() => {
    if (hasData && page > totalPages) {
      onChange({ page: totalPages });
    }
  }, [hasData, onChange, page, totalPages]);

  const setPage = useCallback(
    (value: number) => {
      onChange({ page: Math.max(1, Math.min(totalPages, value)) });
    },
    [onChange, totalPages],
  );

  const setPageSize = useCallback(
    (value: number) => {
      onChange({
        page: 1,
        pageSize: value,
      });
    },
    [onChange],
  );

  return {
    page,
    pageSize,
    totalPages,
    setPage,
    setPageSize,
  };
}
