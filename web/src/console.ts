export async function sendRequest(method: string, path: string, input: string) {
  const url = new URL(path, "http://localhost");
  if (!path.startsWith("/api/") || !url.pathname.startsWith("/api/"))
    throw new Error("Use a local /api/ path.");

  const body = method !== "GET" && input.trim() ? input : undefined;
  if (body) JSON.parse(body);

  const response = await fetch(url.pathname + url.search, {
    method,
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body,
    redirect: "manual",
  });
  if (response.type === "opaqueredirect") return "Redirect (not followed)";
  const text = await response.text();
  let result = text;
  try {
    result = JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    // Empty responses and plain text are valid too.
  }
  return [response.status, result].join("\n").trim();
}
