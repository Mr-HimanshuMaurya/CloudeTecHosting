"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Decorative "server health" panel for the hero.
 * NOTE: the numbers are an illustrative demo, not real telemetry.
 * To show real data later, replace `nodes` with a fetch to your monitoring API.
 */
const nodes = [
  { name: "web-prod-01", role: "Nginx · Next.js", base: 14 },
  { name: "db-primary", role: "PostgreSQL", base: 6 },
  { name: "vps-cluster-04", role: "Isolated VPS", base: 21 },
  { name: "edge-firewall", role: "Perimeter rules", base: 3 },
  { name: "backup-vault", role: "Nightly snapshots", base: 38 },
] as const;

const DAYS = 30;
const INCIDENT_DAY = 17; // one short blip makes 99.9% believable

export function StatusBoard() {
  const reduceMotion = useReducedMotion();
  const [tick, setTick] = useState(0);

  // Gentle latency drift. Deterministic (no Math.random) so it never mismatches on hydrate.
  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => setTick((t) => t + 1), 2400);
    return () => clearInterval(id);
  }, [reduceMotion]);

  return (
    <div className="animate-float">
      <div
        className="rounded-3xl border border-white/12 bg-white/[0.05] p-5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] backdrop-blur-xl sm:p-6"
        role="img"
        aria-label="Illustration of a server health dashboard showing five healthy systems and 99.9% uptime"
      >
        <div className="flex items-center justify-between">
          <p className="font-display text-lg font-semibold tracking-tight text-white">
            Server health
          </p>
          <p className="flex items-center gap-2 text-sm text-white/65">
            <span className="size-2 rounded-full bg-signal" />
            All healthy
          </p>
        </div>

        <ul className="mt-5 divide-y divide-white/10">
          {nodes.map((node, i) => {
            const ms = Math.max(
              1,
              node.base + Math.round(Math.sin(tick * 1.3 + i * 2.1) * 3),
            );
            return (
              <li key={node.name} className="flex items-center gap-3.5 py-3.5">
                <span className="relative flex size-2.5 shrink-0">
                  <span
                    className="absolute inline-flex size-full animate-ping rounded-full bg-signal/60"
                    style={{ animationDelay: `${i * 380}ms`, animationDuration: "2.4s" }}
                  />
                  <span className="relative inline-flex size-2.5 rounded-full bg-signal" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-medium text-white">
                    {node.name}
                  </span>
                  <span className="block truncate text-sm text-white/50">
                    {node.role}
                  </span>
                </span>
                <span className="text-sm text-white/75 tabular-nums">{ms} ms</span>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 border-t border-white/10 pt-5">
          <div className="flex items-baseline justify-between">
            <p className="text-sm text-white/65">Uptime, last 30 days</p>
            <p className="font-display text-xl font-semibold text-white tabular-nums">
              99.9%
            </p>
          </div>
          <div className="mt-3 flex h-9 items-end gap-[3px]" aria-hidden>
            {Array.from({ length: DAYS }, (_, d) => (
              <span
                key={d}
                className={
                  "h-full flex-1 origin-bottom rounded-[2px] animate-bar-in " +
                  (d === INCIDENT_DAY ? "bg-amber-400/90" : "bg-signal/80")
                }
                style={{ animationDelay: `${700 + d * 18}ms` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
