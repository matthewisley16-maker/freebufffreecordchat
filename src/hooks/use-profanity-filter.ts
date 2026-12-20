import { createContext, useContext } from "react";

/**
 * True when the signed-in member turned on Settings → General → "Filter cuss
 * words". Off (and undefined) means the account keeps the default: no filter.
 *
 * The Dashboard reads the value ONCE from `users.me` and provides it through
 * this context. Reading it through a context (instead of a `useQuery` in every
 * message) means a channel with 150 messages has one subscription, not 150.
 */
export const ProfanityFilterContext = createContext(false);

export function useProfanityFilter(): boolean {
  return useContext(ProfanityFilterContext);
}
