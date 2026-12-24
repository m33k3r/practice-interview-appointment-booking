# Studio Nine · Consultations

Reserve a room for a 30-minute design consultation. All times are local. This is a local, single-user interview sandbox with fictional data.

## Start

Use Ruby 3.3+ (tested with Ruby 4), Bundler 4 and Node 24+ with npm.
From the repository root, run `bash bin/dev`. It installs dependencies, prepares
SQLite and starts both servers. Open http://127.0.0.1:5173 after Rails starts.
Use Ctrl+C to stop. Run one exercise at a time.

## Find your way around

- `web/src/main.tsx` renders the React screen. `domain.ts` contains display logic.
- Vite proxies `/api/bookings` to Rails on port 3000.
- `app/controllers/bookings_controller.rb` handles the list and cancel action.
- `app/models/booking.rb` and `db/seeds.rb` describe the data.
- To restore the sample data, stop the servers and run `ruby bin/rails db:reset`. This deletes local development changes to the data.

## Verify

After setup, run these from the root.

```sh
RAILS_ENV=test ruby bin/rails db:prepare
bundle exec rspec
npm --prefix web test
npm --prefix web run build
```

The starter tests cover existing behavior. Read [the assignment](INTERVIEW.md) when ready to start the clock.
