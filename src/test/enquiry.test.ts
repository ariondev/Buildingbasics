import { afterEach, describe, expect, it, vi } from "vitest";

import { sendEnquiry } from "@/lib/enquiry";

afterEach(() => vi.unstubAllGlobals());

const reply = (body: string, status = 200) => vi.stubGlobal("fetch", vi.fn(async () => new Response(body, { status })));

describe("sendEnquiry", () => {
  it("succeeds only when the server confirms", async () => {
    reply('{"ok":true}');
    expect(await sendEnquiry("quote", new FormData())).toBe(true);
  });

  it("fails on a server error", async () => {
    reply('{"ok":false}', 502);
    expect(await sendEnquiry("quote", new FormData())).toBe(false);
  });

  it("fails when the host returns a page instead of running the script", async () => {
    reply("<?php echo 1;");
    expect(await sendEnquiry("callback", new FormData())).toBe(false);
  });

  it("fails when the network is down", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("offline"); }));
    expect(await sendEnquiry("callback", new FormData())).toBe(false);
  });
});
