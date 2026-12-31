import { motion } from "framer-motion";
import { Disc3, Library } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useDiscovery } from "@/hooks/useDiscovery";

export const Header = () => {
  const location = useLocation();
  const { savedTracks } = useDiscovery();

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50"
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <Disc3 className="w-8 h-8 text-primary transition-transform duration-500 group-hover:rotate-180" />
            <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full animate-glow-pulse" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight">
            TRK <span className="text-gradient">FNDR</span>
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors ${
              location.pathname === "/"
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Discover
          </Link>
          <Link
            to="/collection"
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
              location.pathname === "/collection"
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Library className="w-4 h-4" />
            <span>CD Book</span>
            {savedTracks.length > 0 && (
              <span className="bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">
                {savedTracks.length}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </motion.header>
  );
};
