import { Suspense } from "react";
import { UsersDashboard } from "@/features/users-dashboard";

export default function UsersPage() {
  return (
    <Suspense fallback={null}>
      <UsersDashboard />
    </Suspense>
  );
}
