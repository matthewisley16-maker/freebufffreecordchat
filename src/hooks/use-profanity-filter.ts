import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

/**
 * True when the signed-in member turned on Settings → General → "Filter cuss
 * words". Off (and undefined) means the account keeps the default: no filter.
 *
 * `users.me` is already subscribed by the dashboard, so this adds no extra
 * request — and turning the toggle on or off re-renders every message at once.
 */
export function useProfanityFilter(): boolean {
  const me = useQuery(api.users.me, {});
  const settings = me?.settings as { filterProfanity?: boolean } | null | undefined;
  return settings?.filterProfanity === true;
}
