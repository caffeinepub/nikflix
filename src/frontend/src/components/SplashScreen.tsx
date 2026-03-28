import { AnimatePresence, motion } from "motion/react";

interface SplashScreenProps {
  visible: boolean;
}

const STARS = Array.from({ length: 80 }, (_, i) => ({
  id: `star-${i}`,
  width: (((i * 17) % 30) + 10) / 10,
  height: (((i * 13) % 25) + 10) / 10,
  top: (i * 97) % 100,
  left: (i * 83) % 100,
  duration: (((i * 7) % 20) + 10) / 10,
  delay: ((i * 11) % 20) / 10,
}));

export default function SplashScreen({ visible }: SplashScreenProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: "#000" }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Animated stars */}
          <div className="absolute inset-0 overflow-hidden">
            {STARS.map((star) => (
              <motion.div
                key={star.id}
                className="absolute rounded-full bg-white"
                style={{
                  width: star.width,
                  height: star.height,
                  top: `${star.top}%`,
                  left: `${star.left}%`,
                }}
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{
                  duration: star.duration,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: star.delay,
                }}
              />
            ))}
          </div>

          {/* Logo */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "backOut" }}
            className="relative z-10 text-center"
          >
            <motion.h1
              className="text-7xl md:text-9xl font-black tracking-widest"
              style={{
                color: "#E50914",
                textShadow:
                  "0 0 40px rgba(229,9,20,0.8), 0 0 80px rgba(229,9,20,0.4)",
                fontFamily: "Impact, Arial Black, sans-serif",
                letterSpacing: "0.1em",
              }}
              animate={{
                textShadow: [
                  "0 0 40px rgba(229,9,20,0.8), 0 0 80px rgba(229,9,20,0.4)",
                  "0 0 60px rgba(229,9,20,1), 0 0 120px rgba(229,9,20,0.6)",
                  "0 0 40px rgba(229,9,20,0.8), 0 0 80px rgba(229,9,20,0.4)",
                ],
              }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            >
              NIKFLIX
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-4"
            >
              <p
                className="text-lg md:text-2xl font-semibold tracking-[0.3em] uppercase"
                style={{ color: "#ffffff" }}
              >
                Created by{" "}
                <span style={{ color: "#E50914", fontWeight: 900 }}>
                  Nikhil 104
                </span>
              </p>
            </motion.div>

            {/* Loading bar */}
            <motion.div
              className="mt-10 mx-auto h-1 rounded-full overflow-hidden"
              style={{ width: 200, background: "rgba(255,255,255,0.15)" }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ background: "#E50914" }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.2, ease: "easeInOut" }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
