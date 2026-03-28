import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import type { MovieData } from "../data/movies";
import MovieCard from "./MovieCard";

interface MovieRowProps {
  title: string;
  movies: MovieData[];
  onPlayTrailer: (movie: MovieData) => void;
}

export default function MovieRow({
  title,
  movies,
  onPlayTrailer,
}: MovieRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "right" ? 600 : -600,
      behavior: "smooth",
    });
  };

  if (movies.length === 0) return null;

  return (
    <div className="mb-8">
      <h2
        className="text-white text-xl font-bold mb-3 px-4 md:px-12 font-display tracking-wider"
        style={{ letterSpacing: "0.05em" }}
      >
        {title}
      </h2>

      <div className="relative group/row">
        <button
          type="button"
          onClick={() => scroll("left")}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full flex items-center justify-center text-white opacity-0 group-hover/row:opacity-100 transition-opacity duration-200"
          style={{
            background: "rgba(0,0,0,0.7)",
            border: "1px solid rgba(255,255,255,0.2)",
          }}
          aria-label="Scroll left"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          type="button"
          onClick={() => scroll("right")}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full flex items-center justify-center text-white opacity-0 group-hover/row:opacity-100 transition-opacity duration-200"
          style={{
            background: "rgba(0,0,0,0.7)",
            border: "1px solid rgba(255,255,255,0.2)",
          }}
          aria-label="Scroll right"
        >
          <ChevronRight size={20} />
        </button>

        <div
          ref={scrollRef}
          className="movie-row-scroll flex gap-3 px-4 md:px-12 pb-4"
          style={{ paddingTop: "8px" }}
        >
          {movies.map((movie, i) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              index={i}
              onPlayTrailer={onPlayTrailer}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
