import { beforeEach, describe, expect, it, vi } from "vitest";

const track = { id: "t1", title: "Song", artist: "Artist", artworkUrl: "" };
const load = async () => {
  vi.resetModules(); // same as reloading the page
  return (await import("./useDiscovery")).useDiscovery;
};

describe("Digital CD Book", () => {
  beforeEach(() => localStorage.clear());

  it("keeps saved tracks after a page reload, but not the last search", async () => {
    const before = await load();
    before.getState().setMode("mood");
    before.getState().saveTrack(track);
    const after = await load();
    expect(after.getState().savedTracks).toEqual([track]);
    expect(after.getState().mode).toBeNull();
  });

  it("keeps removed tracks removed after a reload", async () => {
    const before = await load();
    before.getState().saveTrack(track);
    before.getState().removeTrack("t1");
    expect((await load()).getState().savedTracks).toEqual([]);
  });
});
