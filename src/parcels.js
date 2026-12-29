import { readFileSync } from "node:fs";

/** Today's parcels: { id, city, promised: "HH:MM", delivered: "HH:MM" or null } */
export const loadDay = () => JSON.parse(readFileSync(new URL("../data/sample-day.json", import.meta.url), "utf8"));

/** Parcels that arrived after the promised time, or are still on the road after it. */
export function lateParcels(parcels, now) {
  return parcels.filter((p) => (p.delivered ?? now) > p.promised);
}
