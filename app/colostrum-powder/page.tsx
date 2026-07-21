import { redirect } from "next/navigation";

// This experience is now the site homepage — keep the old URL alive for anyone
// with it bookmarked, but don't maintain two copies of the same page.
export default function ColostrumPowderRedirect() {
  redirect("/");
}
