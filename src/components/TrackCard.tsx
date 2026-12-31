import { motion } from "framer-motion";
import { Plus, Check, Star } from "lucide-react";
import type { Track } from "@/lib/catalog";
import { Button } from "@/components/ui/button";
import { useDiscovery } from "@/hooks/useDiscovery";
import { YouTubePreviewButton } from "@/components/YouTubePreviewButton";

interface TrackCardProps {
  track: Track;
  index: number;
}

export const TrackCard = ({ track, index }: TrackCardProps) => {
  const { saveTrack, removeTrack, isTrackSaved } = useDiscovery();
  const saved = isTrackSaved(track.id);

  const handleSave = () => {
    if (saved) {
      removeTrack(track.id);
    } else {
      saveTrack({
        id: track.id,
        title: track.title,
        artist: track.artist,
        artworkUrl: track.artworkUrl || "/placeholder.svg",
        youtubeUrl: track.youtubeUrl,
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group neon-border overflow-hidden hover-lift"
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={track.artworkUrl || "/placeholder.svg"}
          alt={track.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {track.isStaffPick && (
          <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-primary/90 backdrop-blur-sm text-primary-foreground px-2.5 py-1 rounded-full text-xs font-medium">
            <Star className="w-3 h-3 fill-current" />
            Staff Pick
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* YouTube Preview Button - primary action */}
        <div className="absolute bottom-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <YouTubePreviewButton youtubeUrl={track.youtubeUrl} title={`${track.artist} - ${track.title}`} />
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-display font-semibold text-foreground truncate">
            {track.title}
          </h3>
          <p className="text-sm text-muted-foreground truncate">{track.artist}</p>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex gap-1.5 flex-wrap">
            {track.genre && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                {track.genre}
              </span>
            )}
            {track.mood && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent">
                {track.mood}
              </span>
            )}
          </div>
          <Button
            variant={saved ? "saved" : "save"}
            size="sm"
            onClick={handleSave}
            className="min-w-[80px] shrink-0"
          >
            {saved ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Saved
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                Save
              </>
            )}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
