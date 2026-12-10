// Input validation only: no page access, no storage.
function validateName(raw) {
  const name = raw.trim();
  if (!/^[\p{L}\p{N} ]{2,20}$/u.test(name)) {
    return { ok: false, error: "Enter a name (2-20 letters or digits)" };
  }
  return { ok: true, value: name };
}

function validateSeats(raw) {
  const text = raw.trim();
  if (!/^[1-4]$/.test(text)) {
    return { ok: false, error: "Choose 1 to 4 seats" };
  }
  return { ok: true, value: Number(text) };
}
