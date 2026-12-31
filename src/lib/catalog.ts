import trackData from "@/data/tracks.json";
import { getUSRegion, isInternationalLocation, type LocationScope } from "./discoveryLocations";

export interface Track {
  id: string;
  title: string;
  artist: string;
  genre: string;
  subGenre: string | null;
  mood: string;
  city: string;
  state: string;
  artworkUrl: string | null;
  youtubeUrl: string | null;
  isStaffPick: boolean;
}

export interface TrackFilters {
  mode: "location" | "mood" | "genre" | null;
  locationScope?: LocationScope;
  region?: string;
  state?: string;
  city?: string;
  mood?: string;
  genre?: string;
  subGenre?: string;
}

export const tracks: Track[] = trackData;

export const moods = [
  "Chill", "Dark", "Energetic", "Introspective", "Melancholic",
  "Nostalgic", "Peaceful", "Romantic", "Soulful", "Uplifting",
];

export const genres = [
  { name: "Alternative", subGenres: ["Indie Rock", "Post-Punk", "Shoegaze"] },
  { name: "Blues", subGenres: ["Delta Blues", "Chicago Blues", "Electric Blues"] },
  { name: "Country", subGenres: ["Alt-Country", "Americana", "Outlaw Country"] },
  { name: "Electronic", subGenres: ["Ambient", "Synthwave", "House", "Techno"] },
  { name: "Hip-Hop", subGenres: ["Conscious Hip-Hop", "Trap", "Boom Bap"] },
  { name: "Jazz", subGenres: ["Neo-Soul", "Fusion", "Bebop"] },
  { name: "R&B", subGenres: ["Contemporary R&B", "Classic Soul", "Funk"] },
  { name: "Rock", subGenres: ["Classic Rock", "Punk", "Grunge"] },
];

export const locations = tracks.map(({ city, state }) => ({ city, state, region: getUSRegion(state) }));

/** Returns the tracks that match the one active way of searching. */
export function findTracks(filters: TrackFilters, catalog: Track[] = tracks): Track[] {
  const { mode, locationScope, region, state, city, mood, genre, subGenre } = filters;

  if (mode === "mood") return mood ? catalog.filter((t) => t.mood === mood) : [];

  if (mode === "genre") {
    if (!genre) return [];
    return catalog.filter((t) => t.genre === genre && (!subGenre || t.subGenre === subGenre));
  }

  if (mode === "location") {
    const international = locationScope === "international";
    if (!international && !region && !state && !city) return [];
    return catalog.filter((t) => {
      const trackRegion = getUSRegion(t.state);
      if (isInternationalLocation({ region: trackRegion, state: t.state, city: t.city }) !== international) return false;
      return (!region || trackRegion === region) && (!state || t.state === state) && (!city || t.city === city);
    });
  }

  return [];
}
