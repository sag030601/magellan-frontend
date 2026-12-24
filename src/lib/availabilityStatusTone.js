/**
 * Badge colour class for an availability status name, shared by the Candidates list and
 * candidate details so a status looks the same everywhere.
 *   On-board          → blue   (status-badge--info)
 *   Not Available…    → red    (status-badge--danger)  e.g. "Not Available", "Not Available for Offshore"
 *   Planned for…      → orange (status-badge--planned) e.g. "Planned for Our Vessel"
 *   On-Leave / Off    → amber  (status-badge--warn)
 *   Unavailable / Hold / Inactive → red
 *   anything else     → green  (status-badge--ok)
 */
export function isOnBoardWithUsStatus(status) {
  const s = String(status || "").toLowerCase().replace(/-/g, " ");
  return s.includes("onboard") || s.includes("on board");
}

export function availabilityStatusTone(status, { emptyTone = "status-badge--ok" } = {}) {
  const s = String(status || "").trim().toLowerCase();
  if (!s || s === "n/a") return emptyTone;
  if (isOnBoardWithUsStatus(status)) return "status-badge--info";
  if (/\bnot\s+available\b/.test(s)) return "status-badge--danger";
  if (s.startsWith("planned")) return "status-badge--planned";
  if (s.includes("leave") || s.includes("off")) return "status-badge--warn";
  if (s.includes("unavailable") || s.includes("hold") || s.includes("inactive")) return "status-badge--danger";
  return "status-badge--ok";
}
