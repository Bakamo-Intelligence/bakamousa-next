"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const SHOW_AFTER_MS = 3000;
const HIDE_AFTER_MS = 12000;
const SEEN_KEY = "drone-report-banner-seen";

function alreadySeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // The browser blocks storage. The banner then shows again on the next load.
  }
}

// The announcement of The Drone Report on the landing page. It slides in under
// the top menu after three seconds and leaves twelve seconds later, or when the
// visitor closes it. It stays while the visitor points at it or has it in
// focus. It appears once per visit.
export default function DroneReportBanner() {
  const [open, setOpen] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (alreadySeen()) return;
    const timer = setTimeout(() => {
      rememberSeen();
      setOpen(true);
    }, SHOW_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open || held) return;
    const timer = setTimeout(() => setOpen(false), HIDE_AFTER_MS);
    return () => clearTimeout(timer);
  }, [open, held]);

  return (
    <div
      role="region"
      aria-label="The Drone Report"
      inert={!open}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      className={`fixed inset-x-0 top-16 z-50 border-y border-accent/40 bg-[#0c0f14]/95 backdrop-blur-md transition-[transform,opacity] duration-700 ease-out motion-reduce:transition-none ${
        open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 md:gap-4 md:px-6">
        <Link
          href="/drones"
          className="group flex-1 py-3.5 text-[13px] text-white md:text-center md:text-base"
          data-analytics-event="cta_click"
          data-analytics-label="Drone Report banner"
          data-analytics-location="home_banner"
          data-analytics-destination="/drones"
        >
          The Drone Report is coming.{" "}
          <span className="text-accent underline-offset-4 group-hover:underline">Take an early look.</span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="-mr-2 p-2 text-xl leading-none text-white/60 transition-colors hover:text-white"
        >
          &times;
        </button>
      </div>
    </div>
  );
}
