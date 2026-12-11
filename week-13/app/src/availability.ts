
import {
  validateAvailabilityInput,
  type AvailabilityInput,
} from './validation';

export type ReasonCode =
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap'
  | 'available';

export type Booking = {
  id: string;
  start: number;
  end: number;
};

// Fictional, read-only bookings.
// Times are represented as minutes after midnight.
export const BOOKINGS: readonly Booking[] = Object.freeze([
  Object.freeze({
    id: 'B1',
    start: 600, // 10:00
    end: 660,   // 11:00
  }),
  Object.freeze({
    id: 'B2',
    start: 840, // 14:00
    end: 900,   // 15:00
  }),
]);

export const AVAILABILITY_MESSAGES: Record<ReasonCode, string> = {
  invalid_time:
    'Invalid input. Check the time and duration. The booking must end by 24:00.',

  past_time:
    'The start time must be in the future. Choose a later time.',

  too_long:
    'The maximum booking duration is 120 minutes.',

  room_blocked:
    'Room A-101 is currently blocked and cannot be booked.',

  overlap:
    'Room A-101 is already booked during part of this time.',

  available:
    'Room A-101 is available for the selected time.',
};

export type AvailabilityRequest = AvailabilityInput & {
  roomBlocked: boolean;
};

export type AvailabilityResult = {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
  start: number | null;
  end: number | null;
};

function result(
  reasonCode: ReasonCode,
  start: number | null = null,
  end: number | null = null
): AvailabilityResult {
  return {
    isAvailable: reasonCode === 'available',
    reasonCode,
    message: AVAILABILITY_MESSAGES[reasonCode],
    start,
    end,
  };
}

export function checkAvailability(
  request: AvailabilityRequest
): AvailabilityResult {
  // Validate input first. Validation order preserves SC1 and SC2.
  const validation = validateAvailabilityInput(request);

    if (!validation.valid) {
    const failed = result(validation.reasonCode);

    if (validation.reasonCode === 'too_long') {
      failed.message = `${request.durationMinutes} minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.`;
    }

    return failed;
  }

  const { start, end } = validation.value;

  // SC4: A blocked room cannot be booked.
  if (request.roomBlocked) {
    return result('room_blocked', start, end);
  }

  // SC3: Two intervals overlap when:
  // requested start < existing end AND requested end > existing start.
  for (const booking of BOOKINGS) {
    if (start < booking.end && end > booking.start) {
      return result('overlap', start, end);
    }
  }

  return result('available', start, end);
}
