import type { Metadata } from "next";
import { DeleteAccountView } from "@/components/sections/DeleteAccountView";

export const metadata: Metadata = {
  title: "Delete Account",
  description: "Request permanent deletion of your CodeJunx account and data.",
  robots: { index: false, follow: false },
};

export default function DeleteAccountPage() {
  return <DeleteAccountView />;
}
