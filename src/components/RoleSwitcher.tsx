"use client";

import { useEffect, useState } from "react";

interface RoleSwitcherProps {
  roles: string[];
}

/**
 * Kinetic vertical role switcher cycling through core disciplines.
 */
export function RoleSwitcher({ roles }: RoleSwitcherProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (roles.length <= 1) return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [roles.length]);

  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-accent">
      <span className="inline-block h-[1px] w-5 bg-accent" aria-hidden="true" />
      <span key={roles[index]} className="animate-fade-up inline-block">
        {roles[index]}
      </span>
    </span>
  );
}