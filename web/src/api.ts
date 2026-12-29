async function request(url: string, method: string, data?: object) {
  const response = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok)
    throw new Error(
      result?.error ||
        `${method} ${url} returned ${response.status}. Check the Rails endpoint.`,
    );
  return result;
}

export async function loadRows<T>(
  live: boolean,
  url: string,
  sample: T[],
): Promise<T[]> {
  if (!live) return sample;
  const rows = await request(url, "GET");
  if (!Array.isArray(rows))
    throw new Error("Expected a JSON array from Rails.");
  return rows;
}

export async function submit(
  live: boolean,
  url: string,
  method: string,
  data?: object,
) {
  if (!live)
    return `Preview only · ${method} ${url}${data ? " " + JSON.stringify(data) : ""}`;
  await request(url, method, data);
  return "";
}
