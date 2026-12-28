// Modified by belda4, 2026, from google/santa-tracker-web.
export const TRACKER_FLIGHT_DURATION = 25 * 60 * 60 * 1000;

export function trackerTakeoff(year) {
  return Date.UTC(year, 11, 24, 10);
}

export function trackerWaitUntilTakeoff(now) {
  const year = new Date(now).getUTCFullYear();
  return now < Date.UTC(year, 11, 24) ? 0 : Math.max(0, trackerTakeoff(year) - now);
}

export function trackerElapsed(now) {
  const year = new Date(now).getUTCFullYear();
  const eve = Date.UTC(year, 11, 24);
  if (now < eve) {
    // Keep the previous Christmas as the reference until this year's reset.
    return (now - trackerTakeoff(year - 1)) % TRACKER_FLIGHT_DURATION;
  }
  return Math.max(0, now - trackerTakeoff(year)) % TRACKER_FLIGHT_DURATION;
}
