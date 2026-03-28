import { Play, Star } from "lucide-react";
import { useState } from "react";
import type { MovieData } from "../data/movies";

interface MovieCardProps {
  movie: MovieData;
  index: number;
  onPlayTrailer: (movie: MovieData) => void;
}

export default function MovieCard({
  movie,
  index,
  onPlayTrailer,
}: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Hide the card entirely if no poster or poster failed to load
  if (!movie.posterUrl || imgError) {
    return null;
  }

  const ratingColor =
    movie.imdbRating >= 8.5
      ? "#22c55e"
      : movie.imdbRating >= 7.0
        ? "#facc15"
        : "#f87171";

  return (
    <button
      type="button"
      data-ocid={`movies.item.${index + 1}`}
      className="relative flex-none cursor-pointer select-none text-left bg-transparent border-0 p-0"
      aria-label={`Watch ${movie.title} trailer`}
      style={{
        width: "180px",
        transition: "transform 0.3s ease",
        transform: isHovered ? "scale(1.15)" : "scale(1)",
        zIndex: isHovered ? 10 : 1,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onPlayTrailer(movie)}
    >
      <div
        className="w-full rounded overflow-hidden relative"
        style={{
          aspectRatio: "2/3",
          background: movie.posterGradient,
          boxShadow: isHovered
            ? `0 0 24px ${movie.accentColor}66, 0 12px 40px rgba(0,0,0,0.9)`
            : "0 4px 16px rgba(0,0,0,0.6)",
          transition: "box-shadow 0.3s ease",
        }}
      >
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="absolute inset-0 w-full h-full object-cover"
          onError={() => setImgError(true)}
        />

        {/* Film grain overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`,
            backgroundSize: "150px 150px",
          }}
        />
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{ background: movie.accentColor }}
        />

        {/* IMDb-style rating badge — top right */}
        <div
          className="absolute top-2 right-2 flex items-center gap-0.5 px-1.5 py-0.5 rounded"
          style={{
            background: "rgba(0,0,0,0.75)",
            backdropFilter: "blur(4px)",
            border: `1px solid ${ratingColor}55`,
          }}
        >
          <Star size={9} style={{ color: ratingColor, fill: ratingColor }} />
          <span
            className="font-bold leading-none"
            style={{ color: ratingColor, fontSize: "10px" }}
          >
            {movie.imdbRating.toFixed(1)}
          </span>
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 p-3"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.95) 0%, transparent 100%)",
          }}
        >
          <p className="text-white font-bold text-sm leading-tight tracking-wide">
            {movie.title}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-white/60 text-xs">{movie.year}</span>
            <span
              className="text-xs px-1 py-0.5 rounded text-white"
              style={{ background: "rgba(229,9,20,0.7)", fontSize: "10px" }}
            >
              {movie.rating}
            </span>
          </div>
        </div>

        {/* Hover overlay */}
        <div
          className="absolute inset-0 flex flex-col justify-between p-3"
          style={{
            background: "rgba(0,0,0,0.75)",
            opacity: isHovered ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-xs px-2 py-1 rounded-full text-white/90"
              style={{ background: "rgba(229,9,20,0.8)" }}
            >
              {movie.category}
            </span>
            <div className="flex items-center gap-1">
              <Star size={10} className="text-yellow-400" fill="#facc15" />
              <span className="text-white text-xs font-semibold">
                {movie.imdbRating.toFixed(1)}
              </span>
            </div>
          </div>

          <div className="text-center">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2"
              style={{
                background: "rgba(229,9,20,0.9)",
                border: "2px solid white",
              }}
            >
              <Play
                size={20}
                className="text-white"
                fill="white"
                style={{ marginLeft: "2px" }}
              />
            </div>
            <p className="text-white/80 text-xs leading-tight line-clamp-3">
              {movie.description.slice(0, 80)}...
            </p>
          </div>
        </div>
      </div>
    </button>
  );
}
