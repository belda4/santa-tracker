import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  TRACKER_FLIGHT_DURATION,
  trackerElapsed,
  trackerTakeoff,
  trackerWaitUntilTakeoff
} from '../static/app/tracker-clock.js';

const hour = 60 * 60 * 1000;

test('includes the remaining Christmas Eve wait only before takeoff', () => {
  const midnight = Date.UTC(2026, 11, 24);
  assert.equal(trackerWaitUntilTakeoff(midnight - 1), 0);
  assert.equal(trackerWaitUntilTakeoff(midnight + hour / 2), 9.5 * hour);
  assert.equal(trackerWaitUntilTakeoff(midnight + 9.5 * hour), hour / 2);
  assert.equal(trackerWaitUntilTakeoff(midnight + 10 * hour), 0);
  assert.equal(trackerWaitUntilTakeoff(midnight + 20 * hour), 0);
});

test('holds Santa at the North Pole until the Christmas Eve takeoff in UTC', () => {
  assert.equal(trackerElapsed(Date.UTC(2026, 11, 24)), 0);
  assert.equal(trackerElapsed(trackerTakeoff(2026) - 1), 0);
  assert.equal(trackerElapsed(trackerTakeoff(2026)), 0);
  assert.equal(trackerElapsed(trackerTakeoff(2026) + 1), 1);
});

test('wraps after 25 hours, even when the tracker has been open for several cycles', () => {
  const takeoff = trackerTakeoff(2026);
  assert.equal(trackerElapsed(takeoff + TRACKER_FLIGHT_DURATION - 1), TRACKER_FLIGHT_DURATION - 1);
  assert.equal(trackerElapsed(takeoff + TRACKER_FLIGHT_DURATION), 0);
  assert.equal(trackerElapsed(takeoff + 3 * TRACKER_FLIGHT_DURATION + 2 * hour), 2 * hour);
});

test('keeps the same phase across January 1 and resets only on Christmas Eve', () => {
  const newYear = Date.UTC(2027, 0, 1);
  const eve = Date.UTC(2027, 11, 24);
  assert.equal(trackerElapsed(newYear), (trackerElapsed(newYear - 1) + 1) % TRACKER_FLIGHT_DURATION);
  assert.notEqual(trackerElapsed(eve - 1), 0);
  assert.equal(trackerElapsed(eve), 0);
});
