// Derived from the strict interval-overlap rule in the Practice 11 Smart Campus checker.
export const ROOM = Object.freeze({ id: 'r1', name: 'Room A-101', blocked: false });
export const BOOKINGS = Object.freeze([
  Object.freeze({ id: 'b1', start: '2027-02-15T09:00:00+05:00', end: '2027-02-15T10:00:00+05:00', title: 'Calculus Lecture' }),
  Object.freeze({ id: 'b2', start: '2027-02-15T10:00:00+05:00', end: '2027-02-15T11:00:00+05:00', title: 'Algebra Tutorial' }),
  Object.freeze({ id: 'b3', start: '2027-02-15T13:00:00+05:00', end: '2027-02-15T14:00:00+05:00', title: 'Faculty Meeting' })
]);

export function overlap(aStart, aEnd, bStart, bEnd) {
  return aStart < bEnd && aEnd > bStart;
}

export function checkAvailability(input, now = Date.now()) {
  const start = typeof input?.start === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/.test(input.start)
    ? Date.parse(input.start) : NaN;
  const duration = input?.duration;
  const blocked = input?.blocked;
  const result = (status, reasonCode, message) => ({ availability: status === 'available', status, reasonCode, message });

  if (!Number.isFinite(start)) return result('validation_error', 'INVALID_START', 'Enter a valid start date and time.');
  if (!Number.isInteger(duration) || duration < 1 || duration > 120) {
    const message = duration > 120
      ? 'Duration cannot exceed 120 minutes. Enter 1 to 120 whole minutes.'
      : 'Duration must be a whole number from 1 to 120 minutes.';
    return result('validation_error', 'INVALID_DURATION', message);
  }
  if (typeof blocked !== 'boolean') return result('validation_error', 'INVALID_ROOM_STATUS', 'Select a valid room status.');
  if (start <= now) return result('validation_error', 'PAST_START', 'Start time must be in the future.');
  if (blocked) return result('unavailable', 'ROOM_BLOCKED', 'Room A-101 is blocked.');

  const end = start + duration * 60_000;
  const booking = BOOKINGS.find(b => overlap(start, end, Date.parse(b.start), Date.parse(b.end)));
  if (booking) return result('unavailable', 'OVERLAP', `Overlaps with ${booking.title}.`);
  return result('available', 'AVAILABLE', 'Room A-101 is available for this interval.');
}
