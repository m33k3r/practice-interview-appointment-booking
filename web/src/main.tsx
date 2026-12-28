import { ApiConsole } from "./ApiConsole";
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { request } from "./api";
import * as domain from "./domain";
import "./style.css";

const endpoint = "/api/bookings";
function App() {
  const [items, setItems] = useState<domain.Booking[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);

  async function refresh() {
    setBusy(true);
    setError("");
    try {
      setItems(await request(endpoint));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    void refresh();
  }, []);
  async function save(id: number, data?: object) {
    setBusy(true);
    setError("");
    try {
      await request(endpoint + "/" + id + "/cancel", "DELETE", data);
      await refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function book(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const [h, m] = String(data.get("time")).split(":").map(Number);
    setBusy(true);
    try {
      await request(endpoint, "POST", {
        room: data.get("room"),
        day: data.get("day"),
        start_minute: h * 60 + m,
      });
      await refresh();
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }
  return (
    <main>
      <header>
        <small>Studio Nine</small>
        <h1>Consultations</h1>
        <p>
          Reserve a room for a 30-minute design consultation. All times are
          local.
        </p>
      </header>
      <form onSubmit={book}>
        <select name="room" aria-label="Room">
          <option>Oak</option>
          <option>Ash</option>
        </select>
        <input
          name="day"
          aria-label="Date"
          type="date"
          required
          defaultValue="2027-05-10"
        />
        <input
          type="time"
          aria-label="Time"
          name="time"
          step="900"
          required
          defaultValue="10:15"
        />
        <button disabled={busy}>Reserve</button>
      </form>
      {error && <p role="alert">{error}</p>}
      {busy && <p role="status">Updating…</p>}
      {!busy && !error && !items.length && <p>No results.</p>}
      {items.map((item) => (
        <article key={item.id}>
          <div>
            <strong>
              {item.room} · {item.day}
            </strong>
            <p>
              {domain.time(item.start_minute)} –{" "}
              {domain.time(item.start_minute + 30)}
            </p>
          </div>
          <button disabled={busy} onClick={() => save(item.id)}>
            Cancel
          </button>
        </article>
      ))}
      <ApiConsole endpoint={endpoint} />
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
