import { Eye, EyeOff, Lock, Phone, User, X } from "lucide-react";
import { useState } from "react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: { name: string }) => void;
}

type Tab = "mobile" | "id";
type Mode = "login" | "register";

export default function AuthModal({
  isOpen,
  onClose,
  onSuccess,
}: AuthModalProps) {
  const [tab, setTab] = useState<Tab>("mobile");
  const [mode, setMode] = useState<Mode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // Mobile tab fields
  const [mobile, setMobile] = useState("");
  const [mobileName, setMobileName] = useState("");

  // ID/Password tab fields
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [idName, setIdName] = useState("");

  if (!isOpen) return null;

  const resetFields = () => {
    setMobile("");
    setMobileName("");
    setUserId("");
    setPassword("");
    setIdName("");
    setError("");
  };

  const switchTab = (t: Tab) => {
    setTab(t);
    setMode("login");
    resetFields();
  };
  const switchMode = (m: Mode) => {
    setMode(m);
    resetFields();
  };

  const handleMobileSubmit = () => {
    setError("");
    const digits = mobile.replace(/\D/g, "");
    if (digits.length !== 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    if (mode === "register") {
      if (!mobileName.trim()) {
        setError("Please enter your name.");
        return;
      }
      const key = `nikflix_mobile_${digits}`;
      if (localStorage.getItem(key)) {
        setError("Mobile number already registered. Please sign in.");
        return;
      }
      localStorage.setItem(key, JSON.stringify({ name: mobileName.trim() }));
      onSuccess({ name: mobileName.trim() });
    } else {
      const key = `nikflix_mobile_${digits}`;
      const stored = localStorage.getItem(key);
      if (!stored) {
        setError("Mobile number not registered. Please sign up.");
        return;
      }
      const { name } = JSON.parse(stored);
      onSuccess({ name });
    }
  };

  const handleIdSubmit = () => {
    setError("");
    if (!userId.trim()) {
      setError("Please enter a User ID.");
      return;
    }
    if (password.length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }
    if (mode === "register") {
      if (!idName.trim()) {
        setError("Please enter your name.");
        return;
      }
      const key = `nikflix_id_${userId.trim().toLowerCase()}`;
      if (localStorage.getItem(key)) {
        setError("User ID already taken. Please choose another.");
        return;
      }
      localStorage.setItem(
        key,
        JSON.stringify({ name: idName.trim(), password }),
      );
      onSuccess({ name: idName.trim() });
    } else {
      const key = `nikflix_id_${userId.trim().toLowerCase()}`;
      const stored = localStorage.getItem(key);
      if (!stored) {
        setError("User ID not found. Please sign up.");
        return;
      }
      const data = JSON.parse(stored);
      if (data.password !== password) {
        setError("Incorrect password.");
        return;
      }
      onSuccess({ name: data.name });
    }
  };

  const handleSubmit = () => {
    if (tab === "mobile") handleMobileSubmit();
    else handleIdSubmit();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.8)" }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-sm rounded-2xl p-6 relative"
        style={{ background: "#141414", border: "1px solid #2a2a2a" }}
      >
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-white/50 hover:text-white"
        >
          <X size={18} />
        </button>

        {/* Logo */}
        <div className="text-center mb-6">
          <span
            className="text-2xl font-black tracking-widest"
            style={{ color: "#E50914" }}
          >
            NIKFLIX
          </span>
          <p className="text-white/50 text-sm mt-1">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </p>
        </div>

        {/* Tabs */}
        <div
          className="flex rounded-lg overflow-hidden mb-6"
          style={{ background: "#0a0a0a" }}
        >
          <button
            type="button"
            onClick={() => switchTab("mobile")}
            className="flex-1 py-2.5 text-sm font-medium flex items-center justify-center gap-2 transition-all"
            style={
              tab === "mobile"
                ? { background: "#E50914", color: "#fff" }
                : { color: "rgba(255,255,255,0.5)" }
            }
          >
            <Phone size={14} /> Mobile No.
          </button>
          <button
            type="button"
            onClick={() => switchTab("id")}
            className="flex-1 py-2.5 text-sm font-medium flex items-center justify-center gap-2 transition-all"
            style={
              tab === "id"
                ? { background: "#E50914", color: "#fff" }
                : { color: "rgba(255,255,255,0.5)" }
            }
          >
            <Lock size={14} /> ID & Password
          </button>
        </div>

        {/* Fields */}
        <div className="space-y-3">
          {tab === "mobile" ? (
            <>
              {mode === "register" && (
                <div className="relative">
                  <User
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
                  />
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={mobileName}
                    onChange={(e) => setMobileName(e.target.value)}
                    className="w-full pl-9 pr-4 py-3 rounded-lg text-white text-sm outline-none"
                    style={{ background: "#222", border: "1px solid #333" }}
                  />
                </div>
              )}
              <div className="relative">
                <Phone
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
                />
                <span className="absolute left-9 top-1/2 -translate-y-1/2 text-white/50 text-sm">
                  +91
                </span>
                <input
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  maxLength={10}
                  className="w-full pl-16 pr-4 py-3 rounded-lg text-white text-sm outline-none"
                  style={{ background: "#222", border: "1px solid #333" }}
                />
              </div>
            </>
          ) : (
            <>
              {mode === "register" && (
                <div className="relative">
                  <User
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
                  />
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={idName}
                    onChange={(e) => setIdName(e.target.value)}
                    className="w-full pl-9 pr-4 py-3 rounded-lg text-white text-sm outline-none"
                    style={{ background: "#222", border: "1px solid #333" }}
                  />
                </div>
              )}
              <div className="relative">
                <User
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
                />
                <input
                  type="text"
                  placeholder="User ID"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  className="w-full pl-9 pr-4 py-3 rounded-lg text-white text-sm outline-none"
                  style={{ background: "#222", border: "1px solid #333" }}
                />
              </div>
              <div className="relative">
                <Lock
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-10 py-3 rounded-lg text-white text-sm outline-none"
                  style={{ background: "#222", border: "1px solid #333" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/80"
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </>
          )}
        </div>

        {/* Error */}
        {error && <p className="mt-3 text-xs text-red-400">{error}</p>}

        {/* Submit */}
        <button
          type="button"
          onClick={handleSubmit}
          className="w-full mt-5 py-3 rounded-lg text-white font-semibold text-sm transition-all hover:brightness-110"
          style={{ background: "#E50914" }}
        >
          {mode === "login" ? "Sign In" : "Create Account"}
        </button>

        {/* Toggle mode */}
        <p className="text-center text-white/40 text-xs mt-4">
          {mode === "login"
            ? "Don't have an account? "
            : "Already have an account? "}
          <button
            type="button"
            onClick={() => switchMode(mode === "login" ? "register" : "login")}
            className="text-white/80 hover:text-white underline"
          >
            {mode === "login" ? "Sign Up" : "Sign In"}
          </button>
        </p>
      </div>
    </div>
  );
}
