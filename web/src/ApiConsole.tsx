import { useState } from "react";
import { sendRequest } from "./console";

export function ApiConsole({ endpoint }: { endpoint: string }) {
  const [method, setMethod] = useState("GET");
  const [result, setResult] = useState("");
  const [pending, setPending] = useState(false);

  return (
    <details className="console">
      <summary>API console</summary>
      <p>
        Requests use the local database. Reload the page to see saved changes.
      </p>
      <form
        onSubmit={async (event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          setPending(true);
          try {
            setResult(
              await sendRequest(
                method,
                String(data.get("path")),
                String(data.get("body") ?? ""),
              ),
            );
          } catch (error) {
            setResult(String(error));
          } finally {
            setPending(false);
          }
        }}
      >
        <select
          aria-label="HTTP method"
          value={method}
          onChange={(e) => setMethod(e.target.value)}
        >
          {["GET", "POST", "PUT", "PATCH", "DELETE"].map((verb) => (
            <option key={verb}>{verb}</option>
          ))}
        </select>
        <input
          name="path"
          aria-label="API path"
          required
          defaultValue={endpoint}
        />
        <button disabled={pending}>{pending ? "Sending…" : "Send"}</button>
        {method !== "GET" && (
          <textarea
            aria-label="JSON body"
            name="body"
            rows={4}
            placeholder="JSON body (optional)"
          />
        )}
      </form>
      <pre role="status">{pending ? "" : result}</pre>
    </details>
  );
}
