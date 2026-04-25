import type { Metadata } from "next";
import { AppShell } from "@/components/app-layout";
import { QueryProvider } from "@/query";
import "./globals.css";

export const metadata: Metadata = {
  title: "Users Dashboard",
  description: "Dashboard for browsing and filtering users.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <AppShell>{children}</AppShell>
        </QueryProvider>
      </body>
    </html>
  );
}
