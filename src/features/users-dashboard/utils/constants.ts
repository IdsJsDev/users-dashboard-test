import type { SortKey, SortOrder } from "@/features/users-dashboard/model/user";

export const DEFAULT_PAGE_SIZE = 8;

export const PAGE_SIZES = [DEFAULT_PAGE_SIZE, 12, 16] as const;

export const SORT_OPTIONS = [
  { label: "First name", value: "firstName" },
  { label: "Last name", value: "lastName" },
  { label: "Age", value: "age" },
  { label: "Role", value: "role" },
] as const satisfies ReadonlyArray<{ label: string; value: SortKey }>;

export const ORDER_OPTIONS = [
  { label: "Ascending", value: "asc" },
  { label: "Descending", value: "desc" },
] as const satisfies ReadonlyArray<{ label: string; value: SortOrder }>;

export const DEFAULT_SORT_BY = SORT_OPTIONS[0].value;
export const DEFAULT_ORDER = ORDER_OPTIONS[0].value;

export const SORT_KEYS = SORT_OPTIONS.map((option) => option.value);
export const SORT_ORDERS = ORDER_OPTIONS.map((option) => option.value);
