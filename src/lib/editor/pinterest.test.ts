import { describe, it, expect } from "vitest";
import {
  pinterestPinId,
  isPinItShortLink,
  pinterestImageCandidates,
} from "./pinterest";

describe("pinterest links", () => {
  it("reads the pin id from country sites", () => {
    expect(pinterestPinId("https://www.pinterest.com/pin/887279564068123340/")).toBe("887279564068123340");
    expect(pinterestPinId("https://br.pinterest.com/pin/1124351863225567517")).toBe("1124351863225567517");
    expect(pinterestPinId("https://uk.pinterest.com/pin/540080180315244922/?some=1")).toBe("540080180315244922");
  });
  it("rejects links that are not a single pin", () => {
    expect(pinterestPinId("https://www.pinterest.com/user/board-name/")).toBeNull();
    expect(pinterestPinId("https://www.pinterest.com/username/")).toBeNull();
    expect(pinterestPinId("https://www.pinterest.com/search/pins/?q=casa")).toBeNull();
  });
  it("flags pin.it short links for resolution", () => {
    expect(isPinItShortLink("https://pin.it/1bXQ6rgNn")).toBe(true);
    expect(isPinItShortLink("https://www.pinterest.com/pin/887279564068123340/")).toBe(false);
  });
  it("turns a preview address into the full-size original first", () => {
    expect(
      pinterestImageCandidates("https://i.pinimg.com/236x/14/28/72/14287288a2314a6607a5304f1364b91f.jpg"),
    ).toEqual([
      "https://i.pinimg.com/originals/14/28/72/14287288a2314a6607a5304f1364b91f.jpg",
      "https://i.pinimg.com/1200x/14/28/72/14287288a2314a6607a5304f1364b91f.jpg",
      "https://i.pinimg.com/736x/14/28/72/14287288a2314a6607a5304f1364b91f.jpg",
      "https://i.pinimg.com/564x/14/28/72/14287288a2314a6607a5304f1364b91f.jpg",
      "https://i.pinimg.com/236x/14/28/72/14287288a2314a6607a5304f1364b91f.jpg",
    ]);
  });
  it("keeps an unknown address untouched", () => {
    expect(pinterestImageCandidates("https://example.com/a.jpg")).toEqual(["https://example.com/a.jpg"]);
  });
});
