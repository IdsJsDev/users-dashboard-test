import { redirect } from "next/navigation";
import { APP_ROUTES } from "@/config";

export default function Home() {
  redirect(APP_ROUTES.users);
}
