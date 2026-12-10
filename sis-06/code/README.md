# Event Seat Booking (code-based)

Plain HTML and JavaScript. No dependencies, no build step.

## Run

```bash
cd sis-06/code
python3 -m http.server 8000
```

Open http://localhost:8000 in a browser.

## Files

- `validation.js`: input validation
- `logic.js`: booking rules (capacity 10, duplicates)
- `ui.js`: page output, events, saving in localStorage
