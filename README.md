# Studio Nine · Consultations

Reserve a room for a 30-minute design consultation. All times are local. This is a local, single-user interview sandbox with fictional data.

## Run locally

Use Ruby 3.3+ with Bundler 4, Node 24+ and npm. Run `bash bin/dev` from
the root. It installs dependencies, prepares local SQLite data and starts
Rails on port 3000 and Vite on port 5173. Open http://127.0.0.1:5173
once both servers are ready. Use Ctrl+C to stop. Run one app at a time.

## Preview

The default screen reads `web/src/sample.json`. Actions show the HTTP request
without saving. Choose **Use Rails API** to load real data and open the console.

## Explore

The prebuilt client in `web/` uses relative JSON requests under `/api/`.
Open **API console** below the list to try `GET /api/bookings` or send
another local request with an optional JSON body. Changes persist in the
development database. Reload the page to refresh the list.
See `ruby bin/rails routes` for the current interface and `db/seeds.rb`
for sample data. You can also send requests directly to port 3000.

## Verify

After setup, run from the repository root with no external DATABASE_URL set.

```sh
RAILS_ENV=test ruby bin/rails db:prepare
bundle exec rspec
npm --prefix web test
npm --prefix web run build
```

For an independent run, use a fresh clone and a new local branch.
The full baseline is tagged `starter-v2`. Keep prior attempts in their
own directories so their databases and changes stay intact.

## Optional PostgreSQL test run

With a local PostgreSQL server and permission to create a dedicated
disposable database named `appointment_booking_practice_test`, run the following.
Use local PGHOST and PGPORT settings only. Development stays on SQLite.

```sh
PRACTICE_POSTGRES=1 RAILS_ENV=test ruby bin/rails db:prepare
PRACTICE_POSTGRES=1 bundle exec rspec
```
