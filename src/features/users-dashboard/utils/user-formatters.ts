import type { User } from "@/features/users-dashboard/model/user";

export function getFullName(user: User) {
  return `${user.firstName} ${user.lastName}`;
}

export function getInitials(user: User) {
  return `${user.firstName.at(0) ?? ""}${user.lastName.at(0) ?? ""}`;
}

export function formatRole(role: string) {
  return role.slice(0, 1).toUpperCase() + role.slice(1);
}
