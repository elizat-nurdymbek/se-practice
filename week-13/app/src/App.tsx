
import { useRef, useState } from 'react';

import {
  BOOKINGS,
  checkAvailability,
  type AvailabilityResult,
} from './availability';

import { parseTime } from './validation';

import {
  explainAvailability,
  mockAdapter,
} from './explain';

import type {
  ExplainAdapter,
  ExplainInput,
  ExplainResult,
} from './explain';

// Used by the "Simulate API failure" checkbox.
const failingAdapter: ExplainAdapter = async () => {
  throw new Error('Simulated API failure');
};

function formatTime(minutes: number): string {
  if (minutes === 1440) return '24:00';

  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

export default function App() {
  const [now, setNow] = useState('09:00');
  const [start, setStart] = useState('09:30');
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [blocked, setBlocked] = useState(false);

  const [result, setResult] = useState<AvailabilityResult | null>(null);
  const [decided, setDecided] = useState<ExplainInput | null>(null);

  const [simulateFailure, setSimulateFailure] = useState(false);
  const [explainResult, setExplainResult] =
    useState<ExplainResult | null>(null);

  const [explaining, setExplaining] = useState(false);
  const explainRun = useRef(0);

  function check() {
    // Ignore any explanation still in progress.
    explainRun.current += 1;

    setExplainResult(null);
    setExplaining(false);
    setDecided(null);

    const decision = checkAvailability({
      start,
      durationMinutes,
      now,
      roomBlocked: blocked,
    });

    setResult(decision);

    if (
      !decision.isAvailable &&
      decision.reasonCode !== 'overlap' &&
      decision.reasonCode !== 'room_blocked'
    ) {
      // The explanation feature is only enabled for valid time inputs.
      return;
    }

    const startMinutes = parseTime(start);

    if (startMinutes === null || decision.end === null) {
      return;
    }

    const reasonCode = decision.reasonCode;

    setDecided({
      roomLabel: 'Room A-101',
      start: formatTime(startMinutes),
      end: formatTime(decision.end),
      isAvailable: decision.isAvailable,
      reasonCode,
    });
  }

  async function explain() {
    if (!decided) return;

    const run = ++explainRun.current;

    setExplaining(true);
    setExplainResult(null);

    try {
      const output = await explainAvailability(
        decided,
        simulateFailure ? failingAdapter : mockAdapter
      );

      if (run !== explainRun.current) return;

      setExplainResult(output);
    } catch {
      if (run !== explainRun.current) return;

      setExplainResult({
        kind: 'rejected',
        message: 'Unable to generate an explanation.',
      });
    } finally {
      if (run === explainRun.current) {
        setExplaining(false);
      }
    }
  }

  return (
    <main className="page">
      <header>
        <h1>Smart Campus Room Availability</h1>
        <p className="subtitle">
          Check whether Room A-101 is available before making a booking.
        </p>
      </header>

      <section className="panel">
        <h2>Booking details</h2>

        <div className="row">
          <label>
            Room
            <input type="text" value="Room A-101" disabled />
          </label>

          <label>
            Current time
            <input
              type="time"
              value={now}
              onChange={e => setNow(e.target.value)}
              required
            />
          </label>

          <label>
            Start time
            <input
              type="time"
              value={start}
              onChange={e => setStart(e.target.value)}
              required
            />
          </label>

          <label>
            Duration (minutes)
            <input
              type="number"
              min="1"
              max="120"
              step="1"
              value={durationMinutes}
              onChange={e => setDurationMinutes(Number(e.target.value))}
              required
            />
          </label>

          <label className="inline checkbox-label">
            <input
              type="checkbox"
              checked={blocked}
              onChange={e => setBlocked(e.target.checked)}
            />
            Room blocked
          </label>
        </div>

        <button onClick={check}>Check availability</button>
      </section>

      {result && (
        <section
          className={`result-card ${
            result.isAvailable ? 'available' : 'unavailable'
          }`}
          aria-live="polite"
        >
          <h2>
            {result.isAvailable ? 'Available' : 'Unavailable'}
          </h2>

          <div className="result-details">
            <p>
              <strong>isAvailable:</strong>{' '}
              {String(result.isAvailable)}
            </p>

            <p>
              <strong>reasonCode:</strong> {result.reasonCode}
            </p>

            <p>
              <strong>Message:</strong> {result.message}
            </p>

            {result.start !== null && result.end !== null && (
              <p>
                <strong>Requested time:</strong>{' '}
                {formatTime(result.start)}–{formatTime(result.end)}
              </p>
            )}
          </div>
        </section>
      )}

      {decided && (
        <section className="panel explanation">
          <h2>Availability explanation</h2>

          <div className="row">
            <button onClick={explain} disabled={explaining}>
              Explain availability
            </button>

            <label className="inline checkbox-label">
              <input
                type="checkbox"
                checked={simulateFailure}
                onChange={e => setSimulateFailure(e.target.checked)}
              />
              Simulate API failure
            </label>
          </div>

          {explaining && <p>Explaining...</p>}

          {explainResult?.kind === 'rejected' && (
            <p className="error">{explainResult.message}</p>
          )}

          {explainResult?.kind === 'explained' && (
            <div className="explanation-box">
              <small>
                {explainResult.source === 'model'
                  ? 'Generated explanation (mock), not a booking decision.'
                  : 'Fallback explanation generated by fixed rules; not a booking decision.'}
              </small>

              <p>{explainResult.explanation}</p>
            </div>
          )}
        </section>
      )}

      <section className="panel">
        <h2>Existing bookings</h2>

        <p className="subtitle">
          These are fictional, read-only example bookings.
        </p>

        <ul className="booking-list">
          {BOOKINGS.map(booking => (
            <li key={booking.id}>
              <strong>{booking.id}</strong>
              {' — '}
              {formatTime(booking.start)}–{formatTime(booking.end)}
            </li>
          ))}
        </ul>
      </section>

      <footer>
        <p>
          Availability checks do not create, edit or delete bookings.
        </p>
      </footer>
    </main>
  );
}
