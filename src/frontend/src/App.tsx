import { Toaster } from "@/components/ui/sonner";
import { motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import AuthModal from "./components/AuthModal";
import CategoryFilter from "./components/CategoryFilter";
import HeroBanner from "./components/HeroBanner";
import MovieCard from "./components/MovieCard";
import MovieRow from "./components/MovieRow";
import Navbar from "./components/Navbar";
import SplashScreen from "./components/SplashScreen";
import StarfieldBackground from "./components/StarfieldBackground";
import TrailerModal from "./components/TrailerModal";
import { FALLBACK_MOVIES, FEATURED_MOVIE, type MovieData } from "./data/movies";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [trailerMovie, setTrailerMovie] = useState<MovieData | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSplash, setShowSplash] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ name: string } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      const query = (e as CustomEvent<string>).detail;
      setSearchQuery(query);
    };
    window.addEventListener("nikflix-search", handler);
    return () => window.removeEventListener("nikflix-search", handler);
  }, []);

  useEffect(() => {
    const openAuth = () => setShowAuthModal(true);
    window.addEventListener("nikflix-open-auth", openAuth);
    return () => window.removeEventListener("nikflix-open-auth", openAuth);
  }, []);

  const filteredMovies = useMemo(() => {
    if (activeCategory === "All") return FALLBACK_MOVIES;
    return FALLBACK_MOVIES.filter((m) => m.category === activeCategory);
  }, [activeCategory]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return FALLBACK_MOVIES.filter((m) => m.title.toLowerCase().includes(q));
  }, [searchQuery]);

  const indianMovies = useMemo(
    () => FALLBACK_MOVIES.filter((m) => m.category === "Indian"),
    [],
  );
  const indianScienceMovies = useMemo(
    () => FALLBACK_MOVIES.filter((m) => m.category === "Indian Science"),
    [],
  );
  const marvelMovies = useMemo(
    () => FALLBACK_MOVIES.filter((m) => m.category === "Marvel"),
    [],
  );
  const dcMovies = useMemo(
    () => FALLBACK_MOVIES.filter((m) => m.category === "DC"),
    [],
  );
  const starWarsMovies = useMemo(
    () => FALLBACK_MOVIES.filter((m) => m.category === "Star Wars"),
    [],
  );
  const fantasyMovies = useMemo(
    () => FALLBACK_MOVIES.filter((m) => m.category === "Fantasy"),
    [],
  );
  const scifiMovies = useMemo(
    () => FALLBACK_MOVIES.filter((m) => m.category === "Sci-Fi"),
    [],
  );
  const actionMovies = useMemo(
    () => FALLBACK_MOVIES.filter((m) => m.category === "Action"),
    [],
  );
  const scienceMovies = useMemo(
    () => FALLBACK_MOVIES.filter((m) => m.category === "Science"),
    [],
  );
  const spaceMovies = useMemo(
    () => FALLBACK_MOVIES.filter((m) => m.category === "Space"),
    [],
  );
  const biographyMovies = useMemo(
    () => FALLBACK_MOVIES.filter((m) => m.category === "Biography"),
    [],
  );
  const silverOakMovies = useMemo(
    () => FALLBACK_MOVIES.filter((m) => m.category === "Silver Oak"),
    [],
  );

  const currentYear = new Date().getFullYear();

  return (
    <>
      <SplashScreen visible={showSplash} />
      <div
        className="min-h-screen"
        style={{
          background: "rgba(0,0,0,0.85)",
          fontFamily: "Inter, sans-serif",
          position: "relative",
          zIndex: 1,
        }}
      >
        <StarfieldBackground />
        <Navbar
          currentUser={currentUser}
          onSignOut={() => setCurrentUser(null)}
          onSignIn={() => setShowAuthModal(true)}
        />
        <HeroBanner movie={FEATURED_MOVIE} onPlayTrailer={setTrailerMovie} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-2"
        >
          <CategoryFilter
            active={activeCategory}
            onChange={setActiveCategory}
          />
        </motion.div>

        <div className="pb-16">
          {searchQuery.trim() ? (
            <motion.div
              key="search-results"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="px-4 md:px-12 mt-6"
            >
              <h2 className="text-white font-bold text-xl mb-4">
                {"\uD83D\uDD0D"} Search results for:{" "}
                <span style={{ color: "#E50914" }}>
                  &#8220;{searchQuery}&#8221;
                </span>
              </h2>
              {searchResults.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                  {searchResults.map((movie, idx) => (
                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      index={idx}
                      onPlayTrailer={setTrailerMovie}
                    />
                  ))}
                </div>
              ) : (
                <div
                  data-ocid="movies.empty_state"
                  className="text-center py-20 text-white/40"
                >
                  <p className="text-lg">
                    No movies found for &#8220;{searchQuery}&#8221;.
                  </p>
                  <p className="text-sm mt-2">Try a different title.</p>
                </div>
              )}
            </motion.div>
          ) : activeCategory === "All" ? (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
              >
                <MovieRow
                  title="\uD83C\uDDEE\uD83C\uDDF3 Indian Blockbusters"
                  movies={indianMovies}
                  onPlayTrailer={setTrailerMovie}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.38 }}
              >
                <MovieRow
                  title="\uD83E\uDDEA Indian Science & Innovation"
                  movies={indianScienceMovies}
                  onPlayTrailer={setTrailerMovie}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <MovieRow
                  title="\uD83C\uDF93 Silver Oak University \u2013 Ahmedabad"
                  movies={silverOakMovies}
                  onPlayTrailer={setTrailerMovie}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
              >
                <MovieRow
                  title="\uD83D\uDD2C Science & Discovery"
                  movies={scienceMovies}
                  onPlayTrailer={setTrailerMovie}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <MovieRow
                  title="\uD83C\uDFA7 Based on True Events"
                  movies={biographyMovies}
                  onPlayTrailer={setTrailerMovie}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
              >
                <MovieRow
                  title="\u26A1 Marvel Universe"
                  movies={marvelMovies}
                  onPlayTrailer={setTrailerMovie}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <MovieRow
                  title="\uD83E\uDD87 DC Universe"
                  movies={dcMovies}
                  onPlayTrailer={setTrailerMovie}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.65 }}
              >
                <MovieRow
                  title="\uD83C\uDF0C Star Wars Universe"
                  movies={starWarsMovies}
                  onPlayTrailer={setTrailerMovie}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <MovieRow
                  title="\uD83E\uDDDE Fantasy Universe"
                  movies={fantasyMovies}
                  onPlayTrailer={setTrailerMovie}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.75 }}
              >
                <MovieRow
                  title="\uD83E\uDD16 Sci-Fi Universe"
                  movies={scifiMovies}
                  onPlayTrailer={setTrailerMovie}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <MovieRow
                  title="\uD83D\uDCA5 Action Universe"
                  movies={actionMovies}
                  onPlayTrailer={setTrailerMovie}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.85 }}
              >
                <MovieRow
                  title="\uD83D\uDE80 Space & Cosmos"
                  movies={spaceMovies}
                  onPlayTrailer={setTrailerMovie}
                />
              </motion.div>
            </>
          ) : (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <MovieRow
                title={`${activeCategory} Movies`}
                movies={filteredMovies}
                onPlayTrailer={setTrailerMovie}
              />
              {filteredMovies.length === 0 && (
                <div
                  data-ocid="movies.empty_state"
                  className="text-center py-20 text-white/40"
                >
                  <p className="text-lg">No movies in this category yet.</p>
                </div>
              )}
            </motion.div>
          )}
        </div>

        <footer
          className="text-center py-8 border-t text-white text-sm"
          style={{ borderColor: "#2a2a2a" }}
        >
          <p className="mb-1">
            <span style={{ color: "#E50914", fontWeight: "bold" }}>
              NIKFLIX
            </span>{" "}
            · Created by{" "}
            <span style={{ color: "#ffffff", fontWeight: "bold" }}>
              Nikhil 104
            </span>
          </p>
          <p>
            © {currentYear}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              className="underline hover:text-white/60 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </p>
        </footer>

        {trailerMovie && (
          <TrailerModal
            isOpen={!!trailerMovie}
            onClose={() => setTrailerMovie(null)}
            youtubeId={trailerMovie.trailerYoutubeId}
            title={trailerMovie.title}
          />
        )}

        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onSuccess={(user) => {
            setCurrentUser(user);
            setShowAuthModal(false);
          }}
        />

        <Toaster />
      </div>
    </>
  );
}
