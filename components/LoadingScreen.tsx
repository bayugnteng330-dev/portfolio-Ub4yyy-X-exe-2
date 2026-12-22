"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = 5000;

    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const value = Math.min((elapsed / duration) * 100, 100);

      setProgress(value);

      if (value >= 100) {
        clearInterval(timer);

        setTimeout(() => {
          setVisible(false);

          setTimeout(() => {
            setFinished(true);
          }, 900);
        }, 500);
      }
    }, 30);

    return () => clearInterval(timer);
  }, []);

  const stars = Array.from({ length: 110 }, (_, i) => ({
    id: i,
    left: `${(i * 47) % 100}%`,
    top: `${(i * 73) % 100}%`,
    size: i % 12 === 0 ? 3 : i % 4 === 0 ? 2 : 1,
    delay: (i % 10) * 0.35,
    duration: 2 + (i % 5),
  }));

  if (finished) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.9, ease: "easeInOut" }}
      className="fixed inset-0 z-[99999] overflow-hidden bg-[#01030b]"
    >
      {/* BACKGROUND */}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#0b1734_0%,#030817_48%,#01030b_100%)]" />

      {/* NEBULA BLUE */}

      <motion.div
        animate={{
          x: [0, 45, 0],
          y: [0, -30, 0],
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-[20%] top-[5%] h-[500px] w-[500px] rounded-full bg-blue-600/30 blur-[130px] sm:h-[700px] sm:w-[700px]"
      />

      {/* NEBULA PURPLE */}

      <motion.div
        animate={{
          x: [0, -45, 0],
          y: [0, 35, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-[20%] top-[20%] h-[500px] w-[500px] rounded-full bg-purple-700/20 blur-[140px] sm:h-[700px] sm:w-[700px]"
      />

      {/* STARS */}

      {stars.map((star) => (
        <motion.span
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            boxShadow: "0 0 7px rgba(147,197,253,0.8)",
          }}
          animate={{
            opacity: [0.15, 1, 0.15],
            scale: [0.7, 1.4, 0.7],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* SHOOTING STARS */}

      <ShootingStar
        className="left-[8%] top-[20%]"
        x={500}
        y={250}
        delay={1}
        duration={3}
        color="blue"
      />

      <ShootingStar
        className="right-[8%] top-[30%]"
        x={-450}
        y={220}
        delay={5}
        duration={3.5}
        color="purple"
      />

      <ShootingStar
        className="left-[55%] top-[8%]"
        x={350}
        y={250}
        delay={9}
        duration={3}
        color="cyan"
      />

      {/* COSMIC ENERGY ORBIT */}

      <div className="pointer-events-none absolute left-1/2 top-[8%] z-10 h-[390px] w-[390px] -translate-x-1/2 sm:h-[480px] sm:w-[480px]">

        {/* CENTRAL AURA */}

        <motion.div
          animate={{
            scale: [0.85, 1.15, 0.85],
            opacity: [0.25, 0.55, 0.25],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-[15%] rounded-full bg-blue-500/20 blur-[75px]"
        />

        {/* OUTER ORBIT */}

        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-[8%] rounded-full border border-blue-400/20"
        >
          <div className="absolute -top-1 left-1/2 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_18px_5px_rgba(34,211,238,0.7)]" />
          <div className="absolute bottom-[18%] left-[8%] h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_15px_4px_rgba(59,130,246,0.8)]" />
        </motion.div>

        {/* INNER ORBIT */}

        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-[20%] rounded-full border border-cyan-300/25"
        >
          <div className="absolute right-[8%] top-[12%] h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_18px_5px_rgba(147,197,253,0.8)]" />
          <div className="absolute bottom-[5%] left-[35%] h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_3px_rgba(34,211,238,0.8)]" />
        </motion.div>

        {/* ENERGY RING */}

        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.04, 1],
          }}
          transition={{
            rotate: {
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            },
            scale: {
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="absolute inset-[30%] rounded-full border-2 border-dashed border-blue-400/30 shadow-[0_0_30px_rgba(37,99,235,0.15)]"
        />

        {/* FLOATING ENERGY PARTICLES */}

        {Array.from({ length: 14 }).map((_, index) => (
          <motion.span
            key={index}
            className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-cyan-200 shadow-[0_0_12px_3px_rgba(34,211,238,0.7)]"
            animate={{
              x: [
                Math.cos((index / 14) * Math.PI * 2) * 155,
                Math.cos((index / 14) * Math.PI * 2 + Math.PI) * 155,
                Math.cos((index / 14) * Math.PI * 2) * 155,
              ],
              y: [
                Math.sin((index / 14) * Math.PI * 2) * 155,
                Math.sin((index / 14) * Math.PI * 2 + Math.PI) * 155,
                Math.sin((index / 14) * Math.PI * 2) * 155,
              ],
              opacity: [0.2, 1, 0.2],
              scale: [0.7, 1.5, 0.7],
            }}
            transition={{
              duration: 5 + (index % 4),
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.15,
            }}
          />
        ))}
      </div>

      {/* PLANET */}

      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [0, 3, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-[140px] -top-[150px] hidden h-[380px] w-[380px] sm:block"
      >
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#8b5cf6,#312e81_45%,#08051c_75%)] shadow-[0_0_90px_rgba(124,58,237,0.4)]" />

        <div className="absolute left-[-100px] top-[150px] h-[100px] w-[570px] rotate-[-20deg] rounded-[50%] border-[5px] border-purple-400/40 shadow-[0_0_25px_rgba(168,85,247,0.5)]" />
      </motion.div>

      {/* BOTTOM PLANET */}

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-[230px] -left-[180px] h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle_at_65%_30%,#60a5fa,#172554_45%,#020617_75%)] shadow-[0_0_100px_rgba(59,130,246,0.3)]"
      />

      {/* CENTRAL CONTENT */}

      <div className="absolute inset-0 z-20 flex items-center justify-center px-5">
        <div className="flex w-full max-w-xl flex-col items-center text-center">

          {/* ENERGY LOGO */}

          <div className="relative flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44">

            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full border border-blue-400/20 border-t-blue-400 border-r-cyan-300"
            />

            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-3 rounded-full border border-purple-400/20 border-b-purple-400 border-l-cyan-300"
            />

            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute h-28 w-28 rounded-full bg-blue-500/40 blur-3xl"
            />

            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: 1,
                type: "spring",
              }}
              className="relative flex h-24 w-24 items-center justify-center rounded-full border border-blue-300/50 bg-[#030817]/90 shadow-[0_0_55px_rgba(37,99,235,0.5)] sm:h-28 sm:w-28"
            >
              <span className="text-5xl font-black italic text-blue-300 drop-shadow-[0_0_18px_rgba(96,165,250,1)] sm:text-6xl">
                B
              </span>
            </motion.div>
          </div>

          {/* WELCOME TEXT */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-300 sm:text-sm">
              Welcome To My
            </p>

            <motion.h1
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: 0.7,
                duration: 0.9,
                type: "spring",
              }}
              className="mt-2 bg-gradient-to-r from-blue-400 via-cyan-200 to-blue-500 bg-clip-text text-4xl font-black uppercase tracking-[0.08em] text-transparent sm:text-6xl"
            >
              Portfolio
            </motion.h1>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 130 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="mx-auto mt-4 h-[2px] bg-gradient-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_15px_rgba(34,211,238,0.9)]"
            />
          </motion.div>

          {/* PROGRESS */}

          <div className="mt-10 w-full max-w-[300px]">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gray-400">
                Initializing
              </span>

              <span className="font-mono text-xs text-cyan-300">
                {Math.floor(progress).toString().padStart(2, "0")}%
              </span>
            </div>

            <div className="relative h-[5px] overflow-hidden rounded-full bg-blue-950/80">
              <motion.div
                className="relative h-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-300 to-blue-400"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute right-0 top-1/2 h-6 w-10 -translate-y-1/2 rounded-full bg-cyan-200 blur-md" />
              </motion.div>
            </div>

            <p className="mt-4 text-[9px] uppercase tracking-[0.3em] text-gray-600">
              Preparing digital experience
            </p>
          </div>
        </div>
      </div>

      {/* VIGNETTE */}

      <div className="pointer-events-none absolute inset-0 z-30 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.65)_100%)]" />
    </motion.div>
  );
}

function ShootingStar({
  className,
  x,
  y,
  delay,
  duration,
  color,
}: {
  className: string;
  x: number;
  y: number;
  delay: number;
  duration: number;
  color: "blue" | "purple" | "cyan";
}) {
  const colors = {
    blue: "via-blue-300 shadow-[0_0_12px_rgba(96,165,250,0.9)]",
    purple: "via-purple-300 shadow-[0_0_12px_rgba(192,132,252,0.9)]",
    cyan: "via-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.9)]",
  };

  return (
    <motion.div
      className={`absolute z-10 h-[2px] w-[120px] rotate-[35deg] bg-gradient-to-r from-transparent ${colors[color]} to-transparent ${className}`}
      animate={{
        x: [0, x],
        y: [0, y],
        opacity: [0, 1, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatDelay: 7,
        ease: "easeOut",
      }}
    />
  );
}
