import { describe, expect, it } from "vitest";
import { findTracks, genres, moods, tracks } from "./catalog";

const titles = (filters: Parameters<typeof findTracks>[0]) => findTracks(filters).map((t) => t.title);

describe("findTracks", () => {
  it("finds tracks by mood", () => {
    expect(titles({ mode: "mood", mood: "Energetic" })).toEqual(["Desert Highway", "Neon Skyline"]);
  });
  it("narrows a genre by sub-genre", () => {
    expect(titles({ mode: "genre", genre: "Electronic" })).toHaveLength(3);
    expect(titles({ mode: "genre", genre: "Electronic", subGenre: "House" })).toEqual(["Northern Lights"]);
  });
  it("narrows US locations by region, state and city", () => {
    expect(titles({ mode: "location", region: "Southeast" })).toEqual(["River Street Blues", "Ocean Breeze"]);
    expect(titles({ mode: "location", region: "West", state: "California", city: "Los Angeles" })).toEqual(["Neon Skyline"]);
  });
  it("keeps international music separate", () => {
    expect(titles({ mode: "location", locationScope: "international" })).toEqual(["Northern Lights", "Last Train South"]);
  });
  it("returns nothing until a filter is chosen", () => {
    for (const mode of ["mood", "genre", "location", null] as const) expect(titles({ mode })).toEqual([]);
  });
});

describe("tracks.json", () => {
  it("only uses unique ids and moods and genres the filters offer", () => {
    expect(new Set(tracks.map((t) => t.id)).size).toBe(tracks.length);
    for (const track of tracks) {
      expect(moods).toContain(track.mood);
      const genre = genres.find((g) => g.name === track.genre);
      expect(genre, track.title).toBeDefined();
      if (track.subGenre) expect(genre?.subGenres).toContain(track.subGenre);
    }
  });
});
