"use client";
import WorldMap from "@/components/ui/world-map";
import { motion } from "motion/react";
import { useTheme } from "@/lib/theme";

type Place = {
  city: string;
  note: string;
  lat: number;
  lng: number;
  /** Which side of the dot the label sits on, so close-together points don't overlap. */
  side: "left" | "right";
  home?: boolean;
};

const PLACES: Place[] = [
  { city: "Bijnor, India", note: "Home base", lat: 29.3724, lng: 78.1358, side: "right", home: true },
  { city: "Mumbai, India", note: "Sunteck Realty", lat: 19.076, lng: 72.8777, side: "left" },
  { city: "Zürich, Switzerland", note: "MODOM Grooming", lat: 47.3769, lng: 8.5417, side: "left" },
  { city: "Sydney, Australia", note: "Client", lat: -33.8688, lng: 151.2093, side: "left" },
];

const home = PLACES[0];

// Same projection the map uses, as percentages of the map box.
const pos = (lat: number, lng: number) => ({
  left: `${((lng + 180) / 360) * 100}%`,
  top: `${((90 - lat) / 180) * 100}%`,
});

export function WorldMapSection() {
  const theme = useTheme();
  return (
    <section id="reach" aria-label="Where I work" className="relative py-20 md:py-28 w-full">
      <div className="max-w-7xl mx-auto text-center px-6">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
          Ch. 08 · Global Reach
        </p>
        <p className="font-display text-3xl md:text-6xl tracking-[0.02em] text-text-primary uppercase">
          Based in India,{" "}
          <span className="font-serif italic lowercase text-accent">
            {"serving the world".split("").map((char, idx) => (
              <motion.span
                key={idx}
                className="inline-block"
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.04 }}
              >
                {char === " " ? "\u00a0" : char}
              </motion.span>
            ))}
          </span>
        </p>
        <p className="text-sm md:text-base text-text-secondary max-w-2xl mx-auto py-4">
          I live in India and build websites, SaaS products and AI automations
          for clients in India, Switzerland and Australia.
        </p>
      </div>

      <div className="relative mx-auto max-w-7xl px-4">
        <div className="glass-3d rounded-3xl overflow-hidden p-2 sm:p-4">
          <WorldMap
            lineColor={theme === "dark" ? "#ffcf7a" : "#9a660b"}
            dots={PLACES.filter((p) => !p.home).map((p) => ({
              start: { lat: home.lat, lng: home.lng },
              end: { lat: p.lat, lng: p.lng },
            }))}
          />

          {/* Place labels, laid over the map at the same coordinates as its dots */}
          <ul className="pointer-events-none absolute inset-2 sm:inset-4 m-0 list-none p-0">
            {PLACES.map((p) => (
              <li key={p.city} className="absolute" style={pos(p.lat, p.lng)}>
                <span
                  className={`absolute top-0 -translate-y-1/2 whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[9px] font-medium leading-tight backdrop-blur sm:px-3 sm:py-1 sm:text-[11px] ${
                    p.side === "right" ? "left-0 ml-3 sm:ml-4" : "right-0 mr-3 sm:mr-4"
                  } ${
                    p.home
                      ? "border-accent bg-accent text-accent-fg shadow-[0_0_16px_rgba(255,207,122,0.5)]"
                      : "border-border-light bg-bg-secondary/85 text-text-primary"
                  }`}
                >
                  {p.city}
                  <span className="hidden font-normal opacity-70 sm:inline"> · {p.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
