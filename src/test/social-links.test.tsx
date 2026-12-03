import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";

import { SOCIALS } from "@/lib/social";
import { LivePlayer } from "@/components/LivePlayer";

// WEIUTSO · IU Connection only ever points at its two real accounts.
describe("Redes oficiales", () => {
  it("Instagram and TikTok use the exact accounts the team gave", () => {
    const byName = Object.fromEntries(SOCIALS.map((s) => [s.name, s.url]));

    expect(byName).toEqual({
      Instagram: "https://www.instagram.com/iutso.connection",
      TikTok: "https://www.tiktok.com/@iutso.connection",
    });
  });

  it("every social has a scannable QR image served from the CDN", () => {
    for (const s of SOCIALS) {
      expect(s.qr, `${s.name} QR`).toMatch(/^\/__l5e\/assets-v1\/[0-9a-f-]+\/qr-[a-z]+\.jpg$/);
    }
  });

  it("the live bar's icons open the real accounts in a new tab", () => {
    const { getByLabelText } = render(<LivePlayer />);

    for (const s of SOCIALS) {
      const icon = getByLabelText(`Ver ${s.name} de IU Connection`);
      expect(icon.getAttribute("href")).toBe(s.url);
      expect(icon.getAttribute("target")).toBe("_blank");
      expect(icon.getAttribute("rel")).toContain("noopener");
    }
  });
});
