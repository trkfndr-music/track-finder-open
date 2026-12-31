import { describe, expect, it } from "vitest";
import { getLocationOptions, getInternationalLocationOptions, isInternationalLocation, getUSRegion, states, US_STATES } from "./discoveryLocations";

const locations = [
  { region: "Southeast", state: "Florida", city: "Pensacola" },
  { region: "Southeast", state: "Florida", city: "Pensacola" },
  { region: "Southeast", state: "Georgia", city: "Atlanta" },
  { region: "Northeast", state: "New York", city: "New York" },
  { region: "South London", state: "England", city: "London" },
];

describe("live location discovery options", () => {
  it("offers exactly the five confirmed domestic regions", () => {
    expect(getLocationOptions(locations).regions).toEqual(["Northeast", "Southeast", "Midwest", "Southwest", "West"]);
  });
  it("keeps location discovery US-only", () => {
    expect(getUSRegion("England")).toBeNull();
    expect(getLocationOptions(locations, "South London").states).toEqual([]);
  });
  it("consolidates imported region labels using the state", () => {
    const imported = [
      { region: "West Coast", state: "California", city: "Los Angeles" },
      { region: "Pacific Northwest", state: "Washington", city: "Seattle" },
      { region: "Southwest", state: "Nevada", city: "Las Vegas" },
      { region: "South/Southwest", state: "Texas", city: "Houston" },
      { region: "Southeast/Midwest", state: "Kentucky", city: "Louisville" },
      { region: null, state: "Maryland", city: "Baltimore" },
    ];
    expect(getLocationOptions(imported, "West").states).toEqual(["California", "Nevada", "Washington"]);
    expect(getLocationOptions(imported, "Southwest").states).toEqual(["Texas"]);
    expect(getLocationOptions(imported, "Southeast").states).toEqual(["Kentucky", "Maryland"]);
    expect(getLocationOptions(imported, "Southeast", "Maryland").cities).toEqual(["Baltimore"]);
  });
  it("assigns every US state and DC to exactly one region", () => {
    const mapped = Object.values(states).flat();
    expect([...mapped].sort()).toEqual([...US_STATES].sort());
    expect(new Set(mapped).size).toBe(51);
  });
  it("shows the real states belonging to the chosen region", () => {
    expect(getLocationOptions(locations, "Southeast").states).toEqual(["Florida", "Georgia"]);
  });
  it("includes uploaded cities once and only for their selected state and region", () => {
    expect(getLocationOptions(locations, "Southeast", "Florida").cities).toEqual(["Pensacola"]);
    expect(getLocationOptions(locations, "Northeast", "Florida").cities).toEqual([]);
  });
});

describe("international location browsing", () => {
  it("keeps non-US music separate from domestic and unknown locations", () => {
    expect(isInternationalLocation({ region: "South London", state: "England", city: "London" })).toBe(true);
    expect(isInternationalLocation({ region: "West", state: "California", city: "Los Angeles" })).toBe(false);
    expect(isInternationalLocation({ region: null, state: null, city: null })).toBe(false);
    expect(isInternationalLocation({ region: null, state: "  ", city: null })).toBe(false);
  });
  it("offers international provinces including tracks without a region and narrows cities", () => {
    const international = [...locations, { region: null, state: "Ontario", city: "Ottawa" }, { region: "North America", state: "Ontario", city: "Toronto" }];
    expect(getInternationalLocationOptions(international).states).toEqual(["England", "Ontario"]);
    expect(getInternationalLocationOptions(international, "Ontario").cities).toEqual(["Ottawa", "Toronto"]);
    expect(getInternationalLocationOptions(international, "Florida").cities).toEqual([]);
  });
});
