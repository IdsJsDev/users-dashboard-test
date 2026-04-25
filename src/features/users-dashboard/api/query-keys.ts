import type { GetUsersParams } from "../model/user";

export const usersQueryKeys = {
  all: ["users"] as const,
  list: (params: GetUsersParams) =>
    [...usersQueryKeys.all, "list", params] as const,
};
