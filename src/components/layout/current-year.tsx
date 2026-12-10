import { cacheLife } from "next/cache";

/**
 * The current year for the footer copyright. Cache Components forbids `new Date()` in a shared server
 * component unless it is cached, so the value is cached for a day and stays in the static shell.
 */
export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
