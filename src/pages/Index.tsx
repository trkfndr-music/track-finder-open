import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Disc3, MapPin, Heart, Music, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDiscovery } from "@/hooks/useDiscovery";
import { Header } from "@/components/Header";
import { DiscoveryFilters } from "@/components/DiscoveryFilters";
import { TrackCard } from "@/components/TrackCard";
import { findTracks } from "@/lib/catalog";

const IntentSelection = () => {
  const { setIntent } = useDiscovery();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative z-10 text-center max-w-2xl"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center justify-center w-20 h-20 mb-8 relative"
        >
          <Disc3 className="w-20 h-20 text-primary" />
          <div className="absolute inset-0 bg-primary/30 blur-2xl rounded-full animate-glow-pulse" />
        </motion.div>

        <h1 className="font-display text-5xl md:text-6xl font-bold mb-4 tracking-tight">
          TRK <span className="text-gradient">FNDR</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-12">
          Human-curated music discovery
        </p>

        <div className="space-y-4">
          <p className="text-sm text-muted-foreground uppercase tracking-wider mb-6">
            What are you looking for today?
          </p>

          <Button
            variant="hero"
            size="xl"
            onClick={() => setIntent("track")}
            className="w-full max-w-xs"
          >
            <Disc3 className="w-5 h-5" />
            Discover Tracks
            <ArrowRight className="w-5 h-5" />
          </Button>

          <div className="flex flex-wrap justify-center gap-3 pt-4">
            {["Album", "Playlist", "Artist"].map((item) => (
              <Button
                key={item}
                variant="outline"
                size="lg"
                disabled
                className="opacity-40 cursor-not-allowed"
              >
                {item}
                <span className="text-xs ml-1">(Coming Soon)</span>
              </Button>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ModeSelection = () => {
  const { setMode } = useDiscovery();

  const modes = [
    {
      id: "location" as const,
      icon: MapPin,
      title: "By Location",
      description: "Discover music across the US and around the world",
    },
    {
      id: "mood" as const,
      icon: Heart,
      title: "By Mood",
      description: "Find tracks that match your current vibe",
    },
    {
      id: "genre" as const,
      icon: Music,
      title: "By Genre",
      description: "Explore genres and sub-genres you love",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 pb-12 px-4"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            How do you want to find tracks?
          </h2>
          <p className="text-muted-foreground">
            Choose one discovery mode to start exploring
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {modes.map((mode, index) => (
            <motion.button
              key={mode.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setMode(mode.id)}
              className="neon-border p-8 text-left hover-lift group"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors group-hover:shadow-[0_0_20px_hsl(280_100%_65%_/_0.4)]">
                <mode.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">
                {mode.title}
              </h3>
              <p className="text-sm text-muted-foreground">{mode.description}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const DiscoveryResults = () => {
  const { mode, filters, setMode } = useDiscovery();
  const [searchParams] = useSearchParams();
  const locationScope = searchParams.get("locationScope") === "international" ? "international" : "domestic";

  const tracks = findTracks({ mode, ...filters, locationScope });

  const hasFilters =
    (mode === "location" && (locationScope === "international" || filters.region || filters.state || filters.city)) ||
    (mode === "mood" && filters.mood) ||
    (mode === "genre" && filters.genre);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 pb-12 px-4"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="sm" onClick={() => setMode(null)}>
            ← Back
          </Button>
        </div>

        <DiscoveryFilters />

        <AnimatePresence mode="wait">
          {hasFilters && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="mt-8"
            >
              {tracks.length > 0 ? (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <p className="text-muted-foreground">
                      Found{" "}
                      <span className="text-foreground font-medium">
                        {tracks.length}
                      </span>{" "}
                      tracks
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {tracks.map((track, index) => (
                      <TrackCard key={track.id} track={track} index={index} />
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center py-16">
                  <Disc3 className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    No tracks found for this selection
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const Index = () => {
  const { intent, mode } = useDiscovery();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <AnimatePresence mode="wait">
        {!intent && <IntentSelection key="intent" />}
        {intent && !mode && <ModeSelection key="mode" />}
        {intent && mode && <DiscoveryResults key="results" />}
      </AnimatePresence>
    </div>
  );
};

export default Index;
