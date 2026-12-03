import test from 'node:test';
import assert from 'node:assert/strict';
import { BOOKINGS, checkAvailability } from './engine.mjs';
const now = Date.parse('2026-11-26T09:00:00+05:00');
const at = time => `2027-02-15T${time}:00+05:00`;
const input = (time, duration=60, blocked=false) => ({ start: at(time), duration, blocked });
const cases = [
  ['T1 free interval', input('12:00', 30), 'AVAILABLE', true],
  ['T2 overlapping booking', input('10:30'), 'OVERLAP', false],
  ['T3 blocked room', input('12:00', 60, true), 'ROOM_BLOCKED', false],
  ['T4 zero duration', input('12:00', 0), 'INVALID_DURATION', false],
  ['T5 121 minutes', input('12:00', 121), 'INVALID_DURATION', false],
  ['T6 past start', { start:'2026-11-25T10:00:00+05:00',duration:60,blocked:false }, 'PAST_START', false],
  ['T7 adjacent interval', input('11:00'), 'AVAILABLE', true]
];
for (const [name, request, reasonCode, availability] of cases) test(name, () => {
  const actual = checkAvailability(request, now);
  assert.equal(actual.reasonCode, reasonCode);
  assert.equal(actual.availability, availability);
  assert.ok(actual.message.length > 8);
});
test('T8 booking data stays unchanged', () => {
  const before = JSON.stringify(BOOKINGS);
  for (const [, request] of cases) checkAvailability(request, now);
  assert.equal(JSON.stringify(BOOKINGS), before);
  assert.equal(BOOKINGS.length, 3);
});
test('security: script-like input is rejected', () => {
  assert.equal(checkAvailability({start:'<script>alert(1)</script>',duration:60,blocked:false}, now).reasonCode,'INVALID_START');
});
test('boundary: exactly 120 minutes is allowed when free', () => {
  assert.equal(checkAvailability(input('11:00',120), now).reasonCode,'AVAILABLE');
});

test('regression: 121 minutes explains the 120-minute maximum', () => {
  const actual = checkAvailability(input('12:00', 121), now);
  assert.equal(actual.status, 'validation_error');
  assert.equal(actual.reasonCode, 'INVALID_DURATION');
  assert.equal(actual.availability, false);
  assert.equal(actual.message, 'Duration cannot exceed 120 minutes. Enter 1 to 120 whole minutes.');
});
