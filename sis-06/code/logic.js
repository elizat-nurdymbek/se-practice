// Core rules only: takes the current list, returns a new list.
const CAPACITY = 10;

function seatsLeft(bookings) {
  return CAPACITY - bookings.reduce((sum, b) => sum + b.seats, 0);
}

function book(bookings, rawName, rawSeats) {
  const name = validateName(rawName);
  if (!name.ok) return { ok: false, message: name.error, bookings };

  const seats = validateSeats(rawSeats);
  if (!seats.ok) return { ok: false, message: seats.error, bookings };

  const key = name.value.toLowerCase();
  if (bookings.some((b) => b.name.toLowerCase() === key)) {
    return { ok: false, message: "This name already has a booking", bookings };
  }

  const left = seatsLeft(bookings);
  if (seats.value > left) {
    return { ok: false, message: `Only ${left} seats left`, bookings };
  }

  const updated = [...bookings, { name: name.value, seats: seats.value }];
  return {
    ok: true,
    message: `Booked: ${seats.value} seat(s) for ${name.value}. Seats left: ${seatsLeft(updated)}`,
    bookings: updated,
  };
}
