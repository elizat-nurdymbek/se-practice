export type ValidationReason = 'invalid_time' | 'past_time' | 'too_long';

export type AvailabilityInput = {
  start: string;
  durationMinutes: number;
  now: string;
};

export type ValidatedTime = {
  start: number;
  end: number;
  now: number;
};

export type ValidationResult =
  | { valid: true; value: ValidatedTime }
  | { valid: false; reasonCode: ValidationReason; message: string };

export function parseTime(value: string): number | null {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) {
    return null;
  }
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
}

export function validateAvailabilityInput(
  input: AvailabilityInput
): ValidationResult {
  const start = parseTime(input.start);
  const now = parseTime(input.now);

  if (start === null || now === null) {
    return {
      valid: false,
      reasonCode: 'invalid_time',
      message: 'Enter a valid time in HH:MM format.',
    };
  }

  // Rule 1: duration must be a whole number, more than 0
  if (
    !Number.isFinite(input.durationMinutes) ||
    !Number.isInteger(input.durationMinutes) ||
    input.durationMinutes <= 0
  ) {
    return {
      valid: false,
      reasonCode: 'invalid_time',
      message: 'Duration must be a positive whole number of minutes.',
    };
  }

  const end = start + input.durationMinutes;

  // Rule 1: the end must not be after 24:00
  if (end > 1440) {
    return {
      valid: false,
      reasonCode: 'invalid_time',
      message: 'The booking must end by 24:00.',
    };
  }

  // Rule 2: start must be in the future
  if (start <= now) {
    return {
      valid: false,
      reasonCode: 'past_time',
      message: 'The start time must be in the future. Choose a later time.',
    };
  }

  // Rule 3: at most 120 minutes
  if (input.durationMinutes > 120) {
    return {
      valid: false,
      reasonCode: 'too_long',
      message: 'The maximum booking duration is 120 minutes.',
    };
  }

  return { valid: true, value: { start, end, now } };
}