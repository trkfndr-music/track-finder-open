import { useState } from "react";
import { Play, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

function extractYouTubeId(url: string | null): string | null {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/)([a-zA-Z0-9_-]{11})/,
    /^([a-zA-Z0-9_-]{11})$/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

interface YouTubePreviewButtonProps {
  youtubeUrl: string | null;
  title: string;
  size?: "sm" | "md";
}

export function YouTubePreviewButton({ youtubeUrl, title, size = "sm" }: YouTubePreviewButtonProps) {
  const [open, setOpen] = useState(false);
  const videoId = extractYouTubeId(youtubeUrl);

  if (!videoId) return null;

  return (
    <>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen(true);
        }}
        className={`inline-flex items-center justify-center rounded-full bg-primary/90 text-primary-foreground hover:bg-primary transition-all hover:scale-110 ${
          size === "sm" ? "w-8 h-8" : "w-10 h-10"
        }`}
        title={`Preview: ${title}`}
      >
        <Play className={size === "sm" ? "w-3.5 h-3.5 ml-0.5" : "w-4.5 h-4.5 ml-0.5"} />
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl p-0 overflow-hidden bg-black border-border">
          <div className="p-3 flex items-center justify-between bg-card">
            <DialogTitle className="text-sm font-medium truncate pr-4">{title}</DialogTitle>
          </div>
          <div className="aspect-video">
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
              title={`Preview: ${title}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

export { extractYouTubeId };
