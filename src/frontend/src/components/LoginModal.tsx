import { User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const { login, isLoggingIn, isLoginSuccess } = useInternetIdentity();

  useEffect(() => {
    if (isLoginSuccess && isOpen) {
      onClose();
    }
  }, [isLoginSuccess, isOpen, onClose]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          data-ocid="login.modal"
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/80"
            onClick={onClose}
            onKeyDown={(e) => e.key === "Escape" && onClose()}
            role="button"
            tabIndex={-1}
            aria-label="Close modal"
          />

          <motion.div
            className="relative z-10 w-full max-w-sm mx-4 rounded-lg overflow-hidden"
            style={{ background: "#1a1a1a", border: "1px solid #333" }}
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ duration: 0.25 }}
          >
            <button
              type="button"
              data-ocid="login.close_button"
              onClick={onClose}
              className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <div className="p-8">
              <div className="text-center mb-8">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: "#E50914" }}
                >
                  <User size={32} className="text-white" />
                </div>
                <h2 className="text-white text-2xl font-bold">Sign In</h2>
                <p className="text-white/60 text-sm mt-2">
                  Sign in to access your Nikflix account
                </p>
              </div>

              <button
                type="button"
                data-ocid="login.primary_button"
                onClick={login}
                disabled={isLoggingIn}
                className="w-full py-3 rounded font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60"
                style={{ background: "#E50914" }}
                onMouseEnter={(e) => {
                  if (!isLoggingIn)
                    e.currentTarget.style.background = "#f40612";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#E50914";
                }}
              >
                {isLoggingIn ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-label="Loading"
                    >
                      <title>Loading</title>
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Signing in...
                  </>
                ) : (
                  "Sign In with Internet Identity"
                )}
              </button>

              <p className="text-white/40 text-xs text-center mt-4">
                Secured by Internet Computer Protocol
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
