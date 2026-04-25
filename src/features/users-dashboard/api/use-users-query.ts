"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { GetUsersParams } from "../model/user";
import { usersQueryKeys } from "./query-keys";
import { getUsers } from "./users";

export function useUsersQuery(params: GetUsersParams) {
  return useQuery({
    queryKey: usersQueryKeys.list(params),
    queryFn: ({ signal }) => getUsers(params, signal),
    placeholderData: keepPreviousData,
  });
}
