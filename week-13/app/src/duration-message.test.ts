import { describe, expect, it } from 'vitest';
import { checkAvailability } from './availability';

const base = { start: '11:30', now: '09:00', roomBlocked: false };

describe('duration feedback', () => {
  it('C3: 121 minutes is too_long and says the limit', () => {
    const result = checkAvailability({ ...base, durationMinutes: 121 });

    expect(result.reasonCode).toBe('too_long');
    expect(result.message).toBe(
      '121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.'
    );
  });

  it('C2: 120 minutes is still available', () => {
    const result = checkAvailability({ ...base, durationMinutes: 120 });

    expect(result.reasonCode).toBe('available');
    expect(result.message).toBe('Room A-101 is available for the selected time.');
  });

  it('past time is checked before too_long', () => {
    const result = checkAvailability({ ...base, start: '08:00', durationMinutes: 121 });

    expect(result.reasonCode).toBe('past_time');
    expect(result.message).toBe('The start time must be in the future. Choose a later time.');
  });
});
