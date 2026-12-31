import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SavedTrack {
  id: string;
  title: string;
  artist: string;
  artworkUrl: string;
  youtubeUrl?: string | null;
}

type DiscoveryMode = 'location' | 'mood' | 'genre' | null;

interface DiscoveryState {
  intent: 'track' | null;
  mode: DiscoveryMode;
  filters: {
    region?: string;
    state?: string;
    city?: string;
    mood?: string;
    genre?: string;
    subGenre?: string;
  };
  savedTracks: SavedTrack[];
  setIntent: (intent: 'track' | null) => void;
  setMode: (mode: DiscoveryMode) => void;
  setFilters: (filters: Partial<DiscoveryState['filters']>) => void;
  clearFilters: () => void;
  saveTrack: (track: SavedTrack) => void;
  removeTrack: (trackId: string) => void;
  isTrackSaved: (trackId: string) => boolean;
  reset: () => void;
}

export const useDiscovery = create<DiscoveryState>()(persist((set, get) => ({
  intent: null,
  mode: null,
  filters: {},
  savedTracks: [],
  setIntent: (intent) => set({ intent }),
  setMode: (mode) => set({ mode, filters: {} }),
  setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
  clearFilters: () => set({ filters: {} }),
  saveTrack: (track) => set((state) => {
    if (state.savedTracks.find((t) => t.id === track.id)) return state;
    return { savedTracks: [...state.savedTracks, track] };
  }),
  removeTrack: (trackId) => set((state) => ({
    savedTracks: state.savedTracks.filter((t) => t.id !== trackId),
  })),
  isTrackSaved: (trackId) => get().savedTracks.some((t) => t.id === trackId),
  reset: () => set({ intent: null, mode: null, filters: {}, savedTracks: [] }),
}), {
  // Keep only the CD Book between visits; searches always start fresh.
  name: 'trkfndr-cd-book',
  partialize: (state) => ({ savedTracks: state.savedTracks }),
}));
