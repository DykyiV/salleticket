import { describe, expect, it } from "vitest";
import robots from "@/app/robots";

describe("robots.txt", () => {
  it("keeps robots out of dated search results (endless pages) and lets them read the rest", () => {
    expect(robots().rules).toEqual({ userAgent: "*", allow: "/", disallow: "/results?*date=" });
  });
});
