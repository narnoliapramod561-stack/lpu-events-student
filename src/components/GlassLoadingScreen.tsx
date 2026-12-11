import React, { useEffect, useState } from "react";
import { SkeletonCard } from "./EventGrid";

/**
 * Premium Liquid Glass loading stage displayed after the startup logo handoff
 * while initial homepage events and carousel data are still loading.
 */
export const GlassLoadingScreen: React.FC = () => {
  const [statusMessage, setStatusMessage] = useState("");

  // Populate live region after mount so screen readers announce loading reliably
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setStatusMessage("Loading campus events");
    }, 100);
    return () => {
      window.clearTimeout(timer);
      setStatusMessage("");
    };
  }, []);

  return (
    <div className="w-full space-y-6 sm:space-y-10">
      <p className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </p>

      <div
        className="w-full space-y-6 sm:space-y-10 skeleton-container"
        aria-busy="true"
        aria-hidden="true"
        {...({ inert: "" } as any)}
      >
        {/* 1. Glass Hero Stage (matches HeroCarousel dimensions for zero CLS) */}
        <section className="w-full relative rounded-[28px] sm:rounded-[34px] md:rounded-[40px] select-none">
          <div className="relative z-10 w-full aspect-[3/2] sm:aspect-auto sm:min-h-[480px] lg:h-[550px] xl:h-[570px] 2xl:h-[590px] overflow-hidden rounded-[24px] sm:rounded-[34px] md:rounded-[40px] glass-hero-showcase glass-skeleton-card flex flex-col justify-center">
            {/* Ambient Dual-Orb Depth Glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 22% 35%, rgba(30, 58, 138, 0.16) 0%, transparent 52%), radial-gradient(circle at 78% 65%, rgba(255, 107, 0, 0.18) 0%, transparent 54%)",
              }}
            />

            {/* Subtle Desktop Split-Layout Glass Silhouette */}
            <div className="hidden sm:grid grid-cols-12 gap-8 items-center w-full h-full px-8 lg:px-14 py-10 relative z-10 opacity-75">
              <div className="col-span-6 space-y-5">
                <div className="h-7 w-32 rounded-full skeleton-base" />
                <div className="space-y-3">
                  <div className="h-10 w-11/12 rounded-xl skeleton-base" />
                  <div className="h-10 w-3/4 rounded-xl skeleton-base" />
                </div>
                <div className="space-y-2 pt-1">
                  <div className="h-4 w-full rounded-md skeleton-base" />
                  <div className="h-4 w-5/6 rounded-md skeleton-base" />
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <div className="h-11 w-40 rounded-full skeleton-base" />
                  <div className="h-11 w-28 rounded-full skeleton-base" />
                </div>
              </div>

              <div className="col-span-6 flex items-center justify-center">
                <div className="w-full aspect-[16/9] rounded-[24px] glass-skeleton-card p-2">
                  <div className="w-full h-full rounded-[18px] skeleton-base" />
                </div>
              </div>
            </div>

            {/* Centered Floating Liquid Glass Status Pill */}
            <div className="absolute inset-0 z-20 flex items-center justify-center px-4 pointer-events-none">
              <div className="inline-flex items-center gap-3.5 px-5 py-3 sm:px-6 sm:py-3.5 rounded-full bg-white/75 dark:bg-[#14151a]/78 backdrop-blur-2xl backdrop-saturate-[200%] border border-white/85 dark:border-white/15 shadow-[0_16px_42px_-10px_rgba(15,23,42,0.16),inset_0_1px_1px_rgba(255,255,255,0.9)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.18)]">
                <progress
                  aria-label="Loading campus events"
                  className="loading-spinner"
                />
                <div className="flex flex-col text-left">
                  <span className="text-xs sm:text-sm font-heading font-extrabold tracking-tight text-gray-900 dark:text-white">
                    Curating Campus Events
                  </span>
                  <span className="text-[10px] sm:text-xs font-medium text-gray-600 dark:text-gray-300">
                    Syncing live schedules &amp; venues
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Happening Today Glass Strip */}
        <section className="w-full">
          <div className="flex items-center justify-between mb-4">
            <div className="h-6 w-36 rounded-lg skeleton-base" />
            <div className="h-8 w-24 rounded-full skeleton-base" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-[180px] rounded-[22px] glass-skeleton-card p-3.5 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <div className="h-5 w-20 rounded-full skeleton-base" />
                  <div className="h-5 w-12 rounded-full skeleton-base" />
                </div>
                <div className="space-y-2">
                  <div className="h-5 w-4/5 rounded-md skeleton-base" />
                  <div className="h-3.5 w-3/5 rounded-md skeleton-base" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Categories Glass Filter Bar */}
        <section className="w-full">
          <div className="glass-skeleton-card rounded-full px-3 py-2.5 flex items-center gap-2.5 overflow-x-hidden">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-8 w-24 rounded-full skeleton-base flex-shrink-0"
              />
            ))}
          </div>
        </section>

        {/* 4. Event Hub Glass Grid */}
        <section className="w-full">
          <div className="w-full flex items-center justify-center gap-2.5 sm:gap-4 mb-6 sm:mb-8">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-white/20 to-primary/50" />
            <div className="h-7 w-32 rounded-lg skeleton-base" />
            <div className="flex-1 h-px bg-gradient-to-l from-transparent via-gray-300 dark:via-white/20 to-primary/50" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4.5 sm:gap-6 lg:gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
