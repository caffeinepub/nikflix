import { Info, Play } from "lucide-react";
import { motion } from "motion/react";
import type { MovieData } from "../data/movies";

interface HeroBannerProps {
  movie: MovieData;
  onPlayTrailer: (movie: MovieData) => void;
}

export default function HeroBanner({ movie, onPlayTrailer }: HeroBannerProps) {
  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ height: "85vh", minHeight: "500px" }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `url('/assets/generated/hero-bg.dim_1920x1080.jpg') center/cover no-repeat, ${movie.posterGradient}`,
          backgroundBlendMode: "overlay",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 30% 50%, ${movie.accentColor}18 0%, transparent 60%)`,
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: "70%",
          background:
            "linear-gradient(to top, #141414 0%, rgba(20,20,20,0.8) 30%, transparent 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(20,20,20,0.9) 0%, rgba(20,20,20,0.4) 50%, transparent 100%)",
        }}
      />

      <div className="absolute bottom-0 left-0 px-4 md:px-12 pb-20 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span
            className="inline-block px-3 py-1 rounded text-xs font-semibold text-white mb-4"
            style={{ background: "#E50914" }}
          >
            {movie.category.toUpperCase()} · FEATURED
          </span>
        </motion.div>

        <motion.h1
          className="text-white font-display mb-4"
          style={{
            fontSize: "clamp(3rem, 8vw, 6rem)",
            lineHeight: "0.95",
            letterSpacing: "-0.02em",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {movie.title}
        </motion.h1>

        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <span className="text-white/80 text-sm">{movie.year}</span>
          <span className="w-1 h-1 rounded-full bg-white/40" />
          <span
            className="text-xs px-2 py-0.5 rounded border text-white/80"
            style={{ borderColor: "rgba(255,255,255,0.3)" }}
          >
            {movie.rating}
          </span>
        </motion.div>

        <motion.p
          className="text-white/80 text-sm md:text-base mb-8 leading-relaxed"
          style={{ maxWidth: "480px" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          {movie.description}
        </motion.p>

        <motion.div
          className="flex gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <button
            type="button"
            data-ocid="hero.primary_button"
            onClick={() => onPlayTrailer(movie)}
            className="flex items-center gap-2 px-6 py-3 rounded font-semibold text-white transition-all duration-200 hover:brightness-110 active:scale-95"
            style={{ background: "#E50914", fontSize: "0.95rem" }}
          >
            <Play size={18} fill="white" />
            Play Trailer
          </button>
          <button
            type="button"
            data-ocid="hero.secondary_button"
            className="flex items-center gap-2 px-6 py-3 rounded font-semibold text-white transition-all duration-200 hover:bg-white/30 active:scale-95"
            style={{
              background: "rgba(255,255,255,0.15)",
              backdropFilter: "blur(8px)",
              fontSize: "0.95rem",
            }}
          >
            <Info size={18} />
            More Info
          </button>
        </motion.div>
      </div>
    </div>
  );
}
