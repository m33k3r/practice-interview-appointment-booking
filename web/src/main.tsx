import { ApiConsole } from "./ApiConsole";
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import sample from "./sample.json";
import { loadRows, submit } from "./api";
import * as domain from "./domain";
import "./style.css";

const endpoint = "/api/bookings";
const live =
  new URLSearchParams(window.location.search).get("source") === "rails";
function App() {
  const [preview, setPreview] = useState("");
  const [items, setItems] = useState<domain.Booking[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);

  async function refresh() {
    setBusy(true);
    setError("");
    try {
      setItems(await loadRows(live, endpoint, sample));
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
      setPreview(
        await submit(live, endpoint + "/" + id + "/cancel", "DELETE", data),
      );
      if (live) await refresh();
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
      setPreview(
        await submit(live, endpoint, "POST", {
          room: data.get("room"),
          day: data.get("day"),
          start_minute: h * 60 + m,
        }),
      );
      if (live) await refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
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
        <section className="source">
          <strong>{live ? "Rails API" : "Sample data"}</strong>
          <a href={live ? "?source=sample" : "?source=rails"}>
            {live ? "View sample data" : "Use Rails API"}
          </a>
        </section>
        {!live && <p>Actions preview requests without saving changes.</p>}
        <p role="status" className="preview">
          {preview}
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
      {live && <ApiConsole endpoint={endpoint} />}
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
