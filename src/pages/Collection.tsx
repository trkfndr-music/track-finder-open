import { motion, AnimatePresence } from "framer-motion";
import { Disc3, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { useDiscovery } from "@/hooks/useDiscovery";
import { Link } from "react-router-dom";
import { YouTubePreviewButton } from "@/components/YouTubePreviewButton";

const Collection = () => {
  const { savedTracks, removeTrack } = useDiscovery();
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? savedTracks.length - 1 : prev - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prev) =>
      prev === savedTracks.length - 1 ? 0 : prev + 1
    );
  };

  if (savedTracks.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="min-h-screen flex flex-col items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-md"
          >
            <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-secondary/50 flex items-center justify-center">
              <Disc3 className="w-12 h-12 text-muted-foreground" />
            </div>
            <h1 className="font-display text-3xl font-bold mb-4">
              Your Digital CD Book
            </h1>
            <p className="text-muted-foreground mb-8">
              Your collection is empty. Start discovering tracks and save your
              favorites here.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/">Start Discovering</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  const currentTrack = savedTracks[currentIndex];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="min-h-screen pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
              Your Digital CD Book
            </h1>
            <p className="text-muted-foreground">
              {savedTracks.length} track{savedTracks.length !== 1 ? "s" : ""} saved
            </p>
          </motion.div>

          {/* CD Book Viewer */}
          <div className="relative">
            {/* Navigation Arrows */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-16 z-10">
              <Button
                variant="secondary"
                size="icon"
                onClick={goToPrevious}
                className="rounded-full w-12 h-12"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
            </div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-16 z-10">
              <Button
                variant="secondary"
                size="icon"
                onClick={goToNext}
                className="rounded-full w-12 h-12"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>

            {/* CD Case */}
            <div className="flip-card mx-auto max-w-md">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTrack.id}
                  initial={{ opacity: 0, rotateY: -90 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0, rotateY: 90 }}
                  transition={{ duration: 0.4 }}
                  className="neon-border overflow-hidden animate-glow-pulse"
                >
                  {/* CD Art */}
                  <div className="relative aspect-square">
                    <img
                      src={currentTrack.artworkUrl || "/placeholder.svg"}
                      alt={currentTrack.title}
                      className="w-full h-full object-cover"
                    />
                    {/* CD Ring Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-24 h-24 rounded-full border-4 border-background/20 bg-background/10 backdrop-blur-sm" />
                      <div className="absolute w-8 h-8 rounded-full bg-background/30" />
                    </div>
                  </div>

                  {/* Track Info */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h2 className="font-display text-2xl font-bold">
                        {currentTrack.title}
                      </h2>
                      <p className="text-lg text-muted-foreground">
                        {currentTrack.artist}
                      </p>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <div className="flex-1">
                        <YouTubePreviewButton
                          youtubeUrl={currentTrack.youtubeUrl || null}
                          title={`${currentTrack.artist} - ${currentTrack.title}`}
                          size="md"
                        />
                      </div>
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={() => {
                          removeTrack(currentTrack.id);
                          if (currentIndex >= savedTracks.length - 1 && currentIndex > 0) {
                            setCurrentIndex(currentIndex - 1);
                          }
                        }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {savedTracks.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-primary w-6"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Track List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-16"
          >
            <h3 className="font-display text-xl font-semibold mb-6">All Saved Tracks</h3>
            <div className="space-y-2">
              {savedTracks.map((track, index) => (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setCurrentIndex(index)}
                  className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all ${
                    index === currentIndex
                      ? "bg-primary/10 border border-primary/30"
                      : "bg-card hover:bg-secondary/50"
                  }`}
                >
                  <img
                    src={track.artworkUrl || "/placeholder.svg"}
                    alt={track.title}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{track.title}</p>
                    <p className="text-sm text-muted-foreground truncate">
                      {track.artist}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Collection;
