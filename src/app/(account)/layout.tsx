import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AccountShell } from "@/components/account/AccountShell";
import { NOINDEX_ROBOTS, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "My Account | Vrindavan Tattva",
  description: "Manage your Vrindavan Tattva account, orders, and addresses.",
  path: "/profile",
  robots: NOINDEX_ROBOTS,
});

export default function AccountPanelLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <AccountShell>{children}</AccountShell>;
}
