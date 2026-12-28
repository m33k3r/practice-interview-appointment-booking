import { afterEach, expect, it, vi } from "vitest";
import { sendRequest } from "./console";

afterEach(() => {
  vi.unstubAllGlobals();
});

it("shows API failures and sends the original JSON", async () => {
  const fetch = vi
    .fn()
    .mockResolvedValue(new Response('{"error":"invalid"}', { status: 422 }));
  vi.stubGlobal("fetch", fetch);
  const result = await sendRequest("PATCH", "/api/items/1?q=test", "{}");
  expect(fetch).toHaveBeenCalledWith(
    "/api/items/1?q=test",
    expect.objectContaining({
      method: "PATCH",
      body: "{}",
      redirect: "manual",
    }),
  );
  expect(result).toMatch(/^422[\s\S]*invalid/);
});

it("supports empty responses and omits GET bodies", async () => {
  const fetch = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
  vi.stubGlobal("fetch", fetch);
  expect(await sendRequest("GET", "/api/items", "ignored")).toBe("204");
  expect(fetch.mock.calls[0][1].body).toBeUndefined();
});

it("rejects external paths, traversal and invalid JSON before sending", async () => {
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  for (const path of [
    "//example.org/api/items",
    "/api/../private",
    "https://example.org/",
  ])
    await expect(sendRequest("GET", path, "")).rejects.toThrow();
  await expect(sendRequest("POST", "/api/items", "{")).rejects.toThrow();
  expect(fetch).not.toHaveBeenCalled();
});
