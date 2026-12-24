import { it, expect } from "vitest";
import * as domain from "./domain";
it("formats minutes", () => expect(domain.time(605)).toBe("10:05"));
