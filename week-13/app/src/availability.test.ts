
import { describe, expect, it } from 'vitest';

import {
  BOOKINGS,
  checkAvailability,
  AVAILABILITY_MESSAGES,
} from './availability';

import { validateAvailabilityInput } from './validation';

describe('Smart Campus availability contract', () => {
  describe('SC1: Start time must be in the future', () => {
    it('rejects a start time equal to now', () => {
      const result = checkAvailability({
        start: '09:00',
        durationMinutes: 30,
        now: '09:00',
        roomBlocked: false,
      });

      expect(result.reasonCode).toBe('past_time');
      expect(result.isAvailable).toBe(false);
    });

    it('rejects a start time earlier than now', () => {
      const result = checkAvailability({
        start: '08:30',
        durationMinutes: 30,
        now: '09:00',
        roomBlocked: false,
      });

      expect(result.reasonCode).toBe('past_time');
    });

    it('accepts a future start time', () => {
      const result = checkAvailability({
        start: '09:30',
        durationMinutes: 30,
        now: '09:00',
        roomBlocked: false,
      });

      expect(result.reasonCode).toBe('available');
    });
  });

  describe('SC2: Duration validation', () => {
    it('rejects zero minutes', () => {
      const result = checkAvailability({
        start: '09:30',
        durationMinutes: 0,
        now: '09:00',
        roomBlocked: false,
      });

      expect(result.reasonCode).toBe('invalid_time');
    });

    it('rejects negative duration', () => {
      const result = checkAvailability({
        start: '09:30',
        durationMinutes: -10,
        now: '09:00',
        roomBlocked: false,
      });

      expect(result.reasonCode).toBe('invalid_time');
    });

    it('rejects fractional duration', () => {
      const result = checkAvailability({
        start: '09:30',
        durationMinutes: 30.5,
        now: '09:00',
        roomBlocked: false,
      });

      expect(result.reasonCode).toBe('invalid_time');
    });

    it('rejects a duration longer than 120 minutes', () => {
      const result = checkAvailability({
        start: '11:00',
        durationMinutes: 121,
        now: '09:00',
        roomBlocked: false,
      });

      expect(result.reasonCode).toBe('too_long');
    });

    it('accepts exactly 120 minutes', () => {
      const result = checkAvailability({
        start: '11:00',
        durationMinutes: 120,
        now: '09:00',
        roomBlocked: false,
      });

      expect(result.reasonCode).toBe('available');
    });

    it('rejects an end time after 24:00', () => {
      const result = checkAvailability({
        start: '23:30',
        durationMinutes: 31,
        now: '09:00',
        roomBlocked: false,
      });

      expect(result.reasonCode).toBe('invalid_time');
    });

    it('accepts an end time exactly at 24:00', () => {
      const result = checkAvailability({
        start: '23:00',
        durationMinutes: 60,
        now: '09:00',
        roomBlocked: false,
      });

      expect(result.reasonCode).toBe('available');
      expect(result.end).toBe(1440);
    });

    it('checks invalid duration before past time', () => {
      const result = checkAvailability({
        start: '08:00',
        durationMinutes: 0,
        now: '09:00',
        roomBlocked: false,
      });

      expect(result.reasonCode).toBe('invalid_time');
    });
  });

  describe('SC3: Overlapping bookings', () => {
    it('rejects a booking overlapping B1', () => {
      const result = checkAvailability({
        start: '10:30',
        durationMinutes: 30,
        now: '09:00',
        roomBlocked: false,
      });

      expect(result.reasonCode).toBe('overlap');
    });

    it('rejects a booking overlapping B2', () => {
      const result = checkAvailability({
        start: '14:30',
        durationMinutes: 30,
        now: '09:00',
        roomBlocked: false,
      });

      expect(result.reasonCode).toBe('overlap');
    });

    it('allows a booking ending exactly when B1 starts', () => {
      const result = checkAvailability({
        start: '09:00',
        durationMinutes: 60,
        now: '08:00',
        roomBlocked: false,
      });

      expect(result.reasonCode).toBe('available');
    });

    it('allows a booking starting exactly when B1 ends', () => {
      const result = checkAvailability({
        start: '11:00',
        durationMinutes: 60,
        now: '09:00',
        roomBlocked: false,
      });

      expect(result.reasonCode).toBe('available');
    });
  });

  describe('SC4: Blocked room', () => {
    it('rejects a request when the room is blocked', () => {
      const result = checkAvailability({
        start: '11:00',
        durationMinutes: 30,
        now: '09:00',
        roomBlocked: true,
      });

      expect(result.reasonCode).toBe('room_blocked');
      expect(result.isAvailable).toBe(false);
    });

    it('checks blocked status before booking overlaps', () => {
      const result = checkAvailability({
        start: '10:30',
        durationMinutes: 30,
        now: '09:00',
        roomBlocked: true,
      });

      expect(result.reasonCode).toBe('room_blocked');
    });
  });

  describe('SC5: Clear decision without modifying bookings', () => {
    it('returns all three required outputs', () => {
      const result = checkAvailability({
        start: '11:00',
        durationMinutes: 30,
        now: '09:00',
        roomBlocked: false,
      });

      expect(result).toMatchObject({
        isAvailable: true,
        reasonCode: 'available',
        message: AVAILABILITY_MESSAGES.available,
      });
    });

    it('does not modify existing bookings', () => {
      const originalBookings = JSON.stringify(BOOKINGS);

      checkAvailability({
        start: '11:00',
        durationMinutes: 30,
        now: '09:00',
        roomBlocked: false,
      });

      checkAvailability({
        start: '10:30',
        durationMinutes: 30,
        now: '09:00',
        roomBlocked: false,
      });

      expect(JSON.stringify(BOOKINGS)).toBe(originalBookings);
    });

    it('uses the two expected fictional bookings', () => {
      expect(BOOKINGS).toEqual([
        { id: 'B1', start: 600, end: 660 },
        { id: 'B2', start: 840, end: 900 },
      ]);
    });

    it('does not allow modification of the bookings array', () => {
      expect(Object.isFrozen(BOOKINGS)).toBe(true);
      expect(BOOKINGS.every(booking => Object.isFrozen(booking))).toBe(true);
    });
  });

  describe('SC6: Understandable validation feedback', () => {
    it('provides a separate message for every reason code', () => {
      const codes = [
        'invalid_time',
        'past_time',
        'too_long',
        'room_blocked',
        'overlap',
        'available',
      ] as const;

      for (const code of codes) {
        expect(AVAILABILITY_MESSAGES[code]).toBeTruthy();
        expect(typeof AVAILABILITY_MESSAGES[code]).toBe('string');
      }
    });

    it('provides feedback for invalid time format', () => {
      const result = validateAvailabilityInput({
        start: '25:90',
        durationMinutes: 30,
        now: '09:00',
      });

      expect(result.valid).toBe(false);

      if (!result.valid) {
        expect(result.reasonCode).toBe('invalid_time');
        expect(result.message).toBeTruthy();
      }
    });

    it('provides feedback for an invalid current time', () => {
      const result = validateAvailabilityInput({
        start: '11:00',
        durationMinutes: 30,
        now: 'invalid',
      });

      expect(result.valid).toBe(false);
    });

    it('provides a clear message for an overlapping booking', () => {
      const result = checkAvailability({
        start: '10:30',
        durationMinutes: 30,
        now: '09:00',
        roomBlocked: false,
      });

      expect(result.message).toContain('already booked');
    });
  });
});

describe('Contract cases T1-T8', () => {
  const run = (start: string, durationMinutes: number, roomBlocked = false) =>
    checkAvailability({ start, durationMinutes, now: '09:00', roomBlocked });

  it('T1', () => expect(run('11:30', 60)).toMatchObject({ isAvailable: true, reasonCode: 'available' }));
  it('T2', () => expect(run('10:30', 60).reasonCode).toBe('overlap'));
  it('T3', () => expect(run('11:30', 60, true).reasonCode).toBe('room_blocked'));
  it('T4', () => expect(run('11:30', 0).reasonCode).toBe('invalid_time'));
  it('T5', () => expect(run('11:30', 121).reasonCode).toBe('too_long'));
  it('T6', () => expect(run('08:00', 30).reasonCode).toBe('past_time'));
  it('T7', () => expect(run('13:00', 60)).toMatchObject({ isAvailable: true, reasonCode: 'available' }));
  it('T8', () => {
    ['11:30', '10:30', '13:00'].forEach(s => run(s, 60));
    expect(BOOKINGS).toEqual([
      { id: 'B1', start: 600, end: 660 },
      { id: 'B2', start: 840, end: 900 },
    ]);
  });
});