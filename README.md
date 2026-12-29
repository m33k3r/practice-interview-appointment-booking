# Studio Nine · Consultations

Reserve a room for a 30-minute design consultation. All times are local. This is a local, single-user interview sandbox with fictional data.

## Run locally

Use Ruby 3.3+ with Bundler 4, Node 24+ and npm. Run `bash bin/dev` from
the root. It installs dependencies, prepares an empty SQLite database and starts
Rails on port 3000 and Vite on port 5173. Open http://127.0.0.1:5173
once both servers are ready. Use Ctrl+C to stop. Run one app at a time.

## Backend assessment · 60 minutes after setup

The React screen uses [sample JSON](web/src/sample.json). Try the controls to
preview requests. **Use Rails API** switches to real requests and exposes the
API console. Only `GET /api/health` works at first. A missing list route is expected.
Return to **View sample data** at any time. No frontend work is required.

Design a schema, load the [starting data](sample-data/existing.csv) and implement
the contract below. You can seed from JSON or CSV. Use fictional records only.
Return a JSON array matching the sample for `GET /api/bookings`.
Persist changes across reloads. Return 404 for missing IDs and 422 for invalid
input with a JSON `error` message. A rejected write must leave data unchanged.

- POST /api/bookings takes room, day and start_minute. Return 201 with the new booking.
- Accept Oak or Ash, a valid ISO date and quarter-hour starts from 09:00 through 16:30. Each visit lasts 30 minutes.
- Reject overlaps in one room on one date. Oak at 10:15 on May 10, 2027 conflicts with the sample. Oak at 10:30 is valid.
- DELETE /api/bookings/:id/cancel frees the slot and returns 204.

Add request specs for success, a boundary and a rejection. Demonstrate the
workflow in Rails mode and explain one tradeoff. Reserve five minutes for review.

### Optional follow-up · separate from the hour

Reconcile a full schedule by booking ID. Archive missing bookings and report conflicts before applying changes. Use [the next file](sample-data/new-drop.csv).
Explain what happens when the same file arrives twice.

## Verify

After setup, run from the repository root with no external DATABASE_URL set.

```sh
RAILS_ENV=test ruby bin/rails db:prepare
bundle exec rspec
npm --prefix web test
npm --prefix web run build
```

Use a fresh clone for each attempt. The assessment uses separate SQLite files.
The starter tests cover the shell. Add tests for your own implementation.
