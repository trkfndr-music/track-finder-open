export const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
  "Connecticut", "Delaware", "District of Columbia", "Florida", "Georgia",
  "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky",
  "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota",
  "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire",
  "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota",
  "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina",
  "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia",
  "Washington", "West Virginia", "Wisconsin", "Wyoming",
];

export const regions = ["Northeast", "Southeast", "Midwest", "Southwest", "West"];

export const states: Record<string, string[]> = {
  Northeast: ["Connecticut", "Maine", "Massachusetts", "New Hampshire", "New Jersey", "New York", "Pennsylvania", "Rhode Island", "Vermont"],
  Southeast: ["Alabama", "Arkansas", "Delaware", "District of Columbia", "Florida", "Georgia", "Kentucky", "Louisiana", "Maryland", "Mississippi", "North Carolina", "South Carolina", "Tennessee", "Virginia", "West Virginia"],
  Midwest: ["Illinois", "Indiana", "Iowa", "Kansas", "Michigan", "Minnesota", "Missouri", "Nebraska", "North Dakota", "Ohio", "South Dakota", "Wisconsin"],
  Southwest: ["Arizona", "New Mexico", "Oklahoma", "Texas"],
  West: ["Alaska", "California", "Colorado", "Hawaii", "Idaho", "Montana", "Nevada", "Oregon", "Utah", "Washington", "Wyoming"],
};

export function getUSRegion(state: string | null | undefined): string | null {
  return regions.find((region) => states[region].includes(state || "")) || null;
}

export interface DiscoveryLocation {
  region: string | null;
  state: string | null;
  city: string | null;
}

export function getLocationOptions(
  locations: DiscoveryLocation[],
  region?: string,
  state?: string,
) {
  const usLocations = locations
    .filter((location) => US_STATES.includes(location.state || ""))
    .map((location) => ({ ...location, region: getUSRegion(location.state) }));
  const unique = (values: (string | null)[]) =>
    [...new Set(values.filter((value): value is string => !!value))].sort((a, b) => a.localeCompare(b));

  return {
    regions,
    states: unique(usLocations.filter((location) => location.region === region).map((location) => location.state)),
    cities: unique(usLocations.filter((location) => location.region === region && location.state === state).map((location) => location.city)),
  };
}

export type LocationScope = "domestic" | "international";

export function isInternationalLocation(location: DiscoveryLocation): boolean {
  return !!location.state?.trim() && !US_STATES.includes(location.state);
}

export function getInternationalLocationOptions(locations: DiscoveryLocation[], state?: string) {
  const international = locations.filter(isInternationalLocation);
  const unique = (values: (string | null)[]) =>
    [...new Set(values.filter((value): value is string => !!value?.trim()))].sort((a, b) => a.localeCompare(b));
  return {
    states: unique(international.map((location) => location.state)),
    cities: unique(international.filter((location) => location.state === state).map((location) => location.city)),
  };
}
