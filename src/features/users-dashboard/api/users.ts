import { USERS_API_URL } from "@/config";
import type { GetUsersParams, UsersResponse } from "../model/user";

export async function getUsers({
  page,
  limit,
  search,
  sortBy,
  order,
}: GetUsersParams, signal?: AbortSignal): Promise<UsersResponse> {
  const skip = (page - 1) * limit;
  const normalizedSearch = search.trim();
  const endpoint = normalizedSearch ? "/users/search" : "/users";
  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
    sortBy,
    order,
  });

  if (normalizedSearch) {
    params.set("q", normalizedSearch);
  }

  const response = await fetch(
    `${USERS_API_URL}${endpoint}?${params.toString()}`,
    {
      signal,
    },
  );

  if (!response.ok) {
    throw new Error(
      `Failed to load users: ${response.status} ${response.statusText}`,
    );
  }

  return response.json();
}
