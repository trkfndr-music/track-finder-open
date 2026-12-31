import { useSearchParams } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { MapPin, Heart, Music, ChevronRight } from "lucide-react";
import { useDiscovery } from "@/hooks/useDiscovery";
import { genres, locations, moods } from "@/lib/catalog";
import { getLocationOptions, getInternationalLocationOptions } from "@/lib/discoveryLocations";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const DiscoveryFilters = () => {
  const { mode, filters, setFilters } = useDiscovery();
  const [searchParams, setSearchParams] = useSearchParams();
  const locationScope = searchParams.get("locationScope") === "international" ? "international" : "domestic";
  const isInternational = locationScope === "international";

  if (!mode) return null;

  const getModeIcon = () => {
    switch (mode) {
      case "location":
        return <MapPin className="w-5 h-5 text-primary" />;
      case "mood":
        return <Heart className="w-5 h-5 text-primary" />;
      case "genre":
        return <Music className="w-5 h-5 text-primary" />;
    }
  };

  const getModeTitle = () => {
    switch (mode) {
      case "location":
        return "Find by Location";
      case "mood":
        return "Find by Mood";
      case "genre":
        return "Find by Genre";
    }
  };

  const { regions, states: availableStates, cities: availableCities } = getLocationOptions(locations, filters.region, filters.state);
  const internationalOptions = getInternationalLocationOptions(locations, filters.state);
  const selectedGenre = genres.find((g) => g.name === filters.genre);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="card-glass rounded-2xl p-6 space-y-6"
    >
      <div className="flex items-center gap-3">
        {getModeIcon()}
        <h2 className="font-display text-xl font-semibold">{getModeTitle()}</h2>
      </div>

      {mode === "location" && (
        <div className="space-y-4">
          <Tabs value={locationScope} onValueChange={(value) => {
            setFilters({ region: undefined, state: undefined, city: undefined });
            setSearchParams((previous) => { const next = new URLSearchParams(previous); next.set("locationScope", value); return next; });
          }}>
            <TabsList aria-label="Location scope" className="grid w-full max-w-sm grid-cols-2 bg-secondary/50">
              <TabsTrigger value="domestic">Domestic</TabsTrigger>
              <TabsTrigger value="international">International</TabsTrigger>
            </TabsList>
          </Tabs>
          <p className="text-sm text-muted-foreground">{isInternational ? "Explore music from outside the United States. Browse all international tracks or narrow by location." : "Explore US music across five regions, then narrow by state and city."}</p>
          {isInternational && internationalOptions.states.length === 0 && <p className="text-sm text-muted-foreground">No international music is available yet.</p>}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            {!isInternational && <><span>Region</span><ChevronRight className="w-4 h-4" /></>}
            <span>{isInternational ? "State / Province" : "State"}</span>
            <ChevronRight className="w-4 h-4" />
            <span>City</span>
          </div>
          
          <div className={`grid grid-cols-1 ${isInternational ? "md:grid-cols-2" : "md:grid-cols-3"} gap-4`}>
            {!isInternational && <Select
              value={filters.region || ""}
              onValueChange={(value) =>
                setFilters({ region: value, state: undefined, city: undefined })
              }
            >
              <SelectTrigger aria-label="Select Region" className="bg-secondary/50 border-border">
                <SelectValue placeholder="Select Region" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {regions.map((region) => (
                  <SelectItem key={region} value={region}>
                    {region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>}

            <Select
              value={filters.state || ""}
              onValueChange={(value) =>
                setFilters({ state: value, city: undefined })
              }
              disabled={!isInternational && !filters.region}
            >
              <SelectTrigger aria-label={isInternational ? "Select State or Province" : "Select State"} className="bg-secondary/50 border-border">
                <SelectValue placeholder={isInternational ? "All states / provinces" : "Select State"} />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {(isInternational ? internationalOptions.states : availableStates).map((state) => (
                  <SelectItem key={state} value={state}>
                    {state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={filters.city || ""}
              onValueChange={(value) => setFilters({ city: value })}
              disabled={!filters.state}
            >
              <SelectTrigger aria-label="Select City" className="bg-secondary/50 border-border">
                <SelectValue placeholder="Select City" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {(isInternational ? internationalOptions.cities : availableCities).map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      {mode === "mood" && (
        <div className="flex flex-wrap gap-2">
          {moods.map((mood) => (
            <motion.button
              key={mood}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setFilters({ mood })}
              aria-pressed={filters.mood === mood}
              className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                filters.mood === mood
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/50 text-foreground hover:bg-secondary border border-border/50"
              }`}
            >
              {mood}
            </motion.button>
          ))}
        </div>
      )}

      {mode === "genre" && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {genres.map((genre) => (
                <motion.button
                  key={genre.name}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() =>
                    setFilters({ genre: genre.name, subGenre: undefined })
                  }
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    filters.genre === genre.name
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary/50 text-foreground hover:bg-secondary border border-border/50"
                  }`}
                >
                  {genre.name}
                </motion.button>
              ))}
            </div>

            {selectedGenre && selectedGenre.subGenres.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ duration: 0.3 }}
                className="pt-4 border-t border-border"
              >
                <p className="text-sm text-muted-foreground mb-3">Sub-genres</p>
                <div className="flex flex-wrap gap-2">
                  {selectedGenre.subGenres.map((subGenre) => (
                    <motion.button
                      key={subGenre}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setFilters({ subGenre })}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                        filters.subGenre === subGenre
                          ? "bg-accent text-accent-foreground"
                          : "bg-muted text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {subGenre}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
      )}
    </motion.div>
  );
};
