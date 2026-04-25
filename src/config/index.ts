export const USERS_API_URL =
  process.env.NEXT_PUBLIC_USERS_API_URL ?? "https://dummyjson.com";
export const SEARCH_DEBOUNCE_MS = 350;

export const APP_ROUTES = {
  home: "/",
  users: "/users",
} as const;

export const APP_NAV_ITEMS = [
  { label: "Users", href: APP_ROUTES.users },
] as const;
