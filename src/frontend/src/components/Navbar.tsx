import { ChevronDown, LogOut, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import LoginModal from "./LoginModal";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Science", href: "#science" },
  { label: "Space", href: "#space" },
  { label: "Biography", href: "#biography" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const { identity, clear } = useInternetIdentity();

  const isLoggedIn = !!identity;
  const principal = identity?.getPrincipal().toString();
  const initials = principal ? principal.slice(0, 2).toUpperCase() : "?";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    window.dispatchEvent(new CustomEvent("nikflix-search", { detail: value }));
  };

  const clearSearch = () => {
    handleSearchChange("");
    setMobileSearchOpen(false);
  };

  const openMobileSearch = () => {
    setMobileSearchOpen(true);
    setTimeout(() => searchInputRef.current?.focus(), 50);
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
        style={{
          background: scrolled
            ? "rgba(20,20,20,0.97)"
            : "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 100%)",
          backdropFilter: scrolled ? "blur(10px)" : "none",
        }}
      >
        <div className="flex items-center justify-between px-4 md:px-12 py-4 gap-4">
          {/* Logo */}
          <a href="#home" data-ocid="nav.link" className="flex-none">
            <img
              src="/assets/generated/nikflix-logo-transparent.dim_400x120.png"
              alt="Nikflix"
              className="h-8 md:h-10 w-auto object-contain"
            />
          </a>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-ocid="nav.link"
                className="text-white/80 hover:text-white text-sm font-medium transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Search bar — desktop */}
          <div className="hidden md:flex flex-1 max-w-[220px] relative">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none"
            />
            <input
              data-ocid="nav.search_input"
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search movies..."
              className="w-full pl-8 pr-8 py-1.5 rounded-full text-sm text-white placeholder-white/40 outline-none transition-all duration-200"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid transparent",
              }}
              onFocus={(e) => {
                e.currentTarget.style.border =
                  "1px solid rgba(255,255,255,0.5)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.border = "1px solid transparent";
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
              >
                <X size={12} />
              </button>
            )}
          </div>

          {/* Mobile search */}
          <div className="flex md:hidden items-center">
            {mobileSearchOpen ? (
              <div className="relative flex items-center">
                <Search
                  size={14}
                  className="absolute left-3 text-white/50 pointer-events-none"
                />
                <input
                  ref={searchInputRef}
                  data-ocid="nav.search_input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search..."
                  className="pl-8 pr-8 py-1.5 rounded-full text-sm text-white placeholder-white/40 outline-none w-40"
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.5)",
                  }}
                />
                <button
                  type="button"
                  onClick={clearSearch}
                  className="absolute right-3 text-white/50 hover:text-white"
                >
                  <X size={12} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                data-ocid="nav.button"
                onClick={openMobileSearch}
                className="text-white/70 hover:text-white p-1"
              >
                <Search size={18} />
              </button>
            )}
          </div>

          {/* Auth */}
          <div className="flex items-center gap-3">
            {isLoggedIn ? (
              <div className="relative">
                <button
                  type="button"
                  data-ocid="nav.toggle"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 text-white hover:text-white/80 transition-colors"
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: "#E50914" }}
                  >
                    {initials}
                  </div>
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${userMenuOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {userMenuOpen && (
                  <div
                    className="absolute right-0 top-full mt-2 w-44 rounded-lg py-1 shadow-xl z-50"
                    style={{ background: "#1a1a1a", border: "1px solid #333" }}
                  >
                    <div
                      className="px-4 py-2 border-b"
                      style={{ borderColor: "#333" }}
                    >
                      <p className="text-white/50 text-xs truncate">
                        {principal}
                      </p>
                    </div>
                    <button
                      type="button"
                      data-ocid="nav.button"
                      onClick={() => {
                        clear();
                        setUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-white/80 hover:text-white hover:bg-white/5 transition-colors text-sm"
                    >
                      <LogOut size={14} />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                data-ocid="nav.primary_button"
                onClick={() => setLoginOpen(true)}
                className="px-4 py-2 rounded text-sm font-semibold text-white transition-all hover:brightness-110"
                style={{ background: "#E50914" }}
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </nav>

      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}
