import type { Metadata } from "next";
import Invitation from "../components/Invitation";
import { displayName, nameFromPath } from "../lib/guest";

export const metadata: Metadata = { robots: { index: false, follow: false } };

type Props = {
  params: Promise<{ guest: string }>;
  searchParams: Promise<{ to?: string | string[] }>;
};

export default async function GuestPage({ params, searchParams }: Props) {
  const [{ guest }, { to }] = await Promise.all([params, searchParams]);
  const name = nameFromPath(decodeURIComponent(guest)).slice(0, 80);
  return <Invitation guest={displayName(name, typeof to === "string" ? to : "")} />;
}
