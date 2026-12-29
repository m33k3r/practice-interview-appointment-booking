import { afterEach, expect, it, vi } from "vitest";
import { loadRows, submit } from "./api";

afterEach(() => {
  vi.unstubAllGlobals();
});

it("previews the request without reading or writing Rails", async () => {
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  expect(await loadRows(false, "/api/items", [1])).toEqual([1]);
  expect(await submit(false, "/api/items/2", "PATCH", { n: 2 })).toBe(
    'Preview only · PATCH /api/items/2 {"n":2}',
  );
  expect(fetch).not.toHaveBeenCalled();
});

it("uses live results even when the database is empty", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json([])));
  expect(await loadRows(true, "/api/items", [1])).toEqual([]);
});

it("reports a missing API and preserves validation errors", async () => {
  vi.stubGlobal(
    "fetch",
    vi
      .fn()
      .mockResolvedValueOnce(new Response("Missing", { status: 404 }))
      .mockResolvedValueOnce(
        Response.json({ error: "Invalid" }, { status: 422 }),
      ),
  );
  await expect(loadRows(true, "/api/items", [])).rejects.toThrow("404");
  await expect(submit(true, "/api/items", "POST")).rejects.toThrow("Invalid");
});

it("sends the live update and accepts a bodyless success", async () => {
  const fetch = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
  vi.stubGlobal("fetch", fetch);
  expect(await submit(true, "/api/items/2", "PATCH", { n: 2 })).toBe("");
  expect(fetch).toHaveBeenCalledWith(
    "/api/items/2",
    expect.objectContaining({ method: "PATCH", body: '{"n":2}' }),
  );
});
