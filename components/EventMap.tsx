"use client";

import { useEffect, useState } from "react";
import { getUpcomingEvents, type DanEvent } from "@/lib/events";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";

type EventLocation = {
  title: string;
  coords: [longitude: number, latitude: number];
  events: DanEvent[];
};

type MapGeography = {
  rsmKey: string;
  [key: string]: unknown;
};

const GEO_URL = "https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json";

// One pin per city; cities with more than one date (Fort Worth) list each date.
const groupByCity = (events: DanEvent[]): EventLocation[] => {
  const locations = new Map<string, EventLocation>();
  for (const event of events) {
    const existing = locations.get(event.city);
    if (existing) existing.events.push(event);
    else
      locations.set(event.city, {
        title: event.city,
        coords: event.coords,
        events: [event],
      });
  }
  return [...locations.values()];
};

export default function EventMap() {
  const [activeEvent, setActiveEvent] = useState<EventLocation | null>(null);
  const EVENTS = groupByCity(getUpcomingEvents());

  // Close the popup with Escape.
  useEffect(() => {
    if (!activeEvent) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveEvent(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeEvent]);

  return (
    <section className="w-full bg-[#f7f1e8] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[#9a7d56]">
            Train With Dan Mohler
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-[#6f5d4b]">
            Join us in 2027 as we travel across the country, equipping
            believers to walk in identity, love, and the power of the Gospel.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[32px] border border-[#e5d8c8] bg-[#fffaf3] p-5 shadow-sm">
          <ComposableMap
            projection="geoAlbersUsa"
            className="w-full"
            aria-label="Map of upcoming Train With Dan Mohler events"
          >
            <Geographies geography={GEO_URL}>
              {({
                geographies,
              }: {
                geographies: MapGeography[];
              }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#eadcc8"
                    stroke="#fffaf3"
                    strokeWidth={0.8}
                    style={{
                      default: { outline: "none" },
                      hover: { outline: "none", fill: "#e2d1ba" },
                      pressed: { outline: "none" },
                    }}
                  />
                ))
              }
            </Geographies>

            {EVENTS.map((event) => (
              <Marker key={event.title} coordinates={event.coords}>
                <g
                  role="button"
                  tabIndex={0}
                  className="outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b45309]"
                  aria-label={`View ${event.title} event details`}
                  onClick={() => setActiveEvent(event)}
                  onKeyDown={(keyEvent) => {
                    if (keyEvent.key === "Enter" || keyEvent.key === " ") {
                      keyEvent.preventDefault();
                      setActiveEvent(event);
                    }
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <circle
                    r={activeEvent?.title === event.title ? 20 : 16}
                    fill="#b91c1c"
                    opacity={activeEvent?.title === event.title ? 0.25 : 0.15}
                  />
                  <circle
                    r={activeEvent?.title === event.title ? 10 : 8}
                    fill="#dc2626"
                    stroke="#ffffff"
                    strokeWidth={2}
                  />
                  <text
                    textAnchor="middle"
                    y={28}
                    style={{
                      fontSize: "12px",
                      fontWeight: 600,
                      fill: "#4b3b2a",
                      pointerEvents: "none",
                    }}
                  >
                    {event.title}
                  </text>
                </g>
              </Marker>
            ))}
          </ComposableMap>

          {activeEvent && (
            <>
              {/* Dimmed backdrop on phones (tap to close) */}
              <button
                type="button"
                aria-label="Close event details"
                onClick={() => setActiveEvent(null)}
                className="fixed inset-0 z-40 bg-black/40 sm:hidden"
              />

              <div
                role="dialog"
                aria-modal="true"
                aria-label={`${activeEvent.title} event details`}
                className="fixed inset-x-0 bottom-0 z-50 max-h-[85svh] overflow-y-auto rounded-t-[28px] bg-white px-6 pb-8 pt-3 shadow-[0_-20px_60px_rgba(0,0,0,0.25)] sm:absolute sm:inset-x-auto sm:bottom-6 sm:left-6 sm:top-6 sm:z-20 sm:h-fit sm:max-h-[calc(100%-3rem)] sm:w-[360px] sm:rounded-3xl sm:border sm:border-[#eadcc8] sm:p-6 sm:shadow-2xl"
              >
                {/* Grab handle on phones */}
                <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-neutral-200 sm:hidden" />

                <button
                  type="button"
                  aria-label="Close event details"
                  onClick={() => setActiveEvent(null)}
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-xl leading-none text-neutral-500 transition hover:bg-neutral-200 hover:text-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b45309] sm:right-4 sm:top-4"
                >
                  ×
                </button>

                <p className="pr-12 text-xs font-bold uppercase tracking-[0.2em] text-[#b45309]">
                  Power + Love
                </p>
                <h3 className="mt-1 pr-12 text-2xl font-black text-[#2b2118]">
                  {activeEvent.title}
                </h3>

                {/* Venue once (every date in a city shares it) */}
                <p className="mt-2 text-sm leading-6 text-[#6f5d4b]">
                  {activeEvent.events[0].venue === "Venue TBA" ? (
                    "Venue to be announced"
                  ) : (
                    <>
                      <span className="font-semibold text-[#2b2118]">
                        {activeEvent.events[0].venue}
                      </span>
                      {activeEvent.events[0].address && (
                        <>
                          <br />
                          {activeEvent.events[0].address}
                          {activeEvent.events[0].cityState
                            ? `, ${activeEvent.events[0].cityState}`
                            : null}
                        </>
                      )}
                    </>
                  )}
                </p>

                {activeEvent.events.some((event) => event.kids) && (
                  <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#b45309]">
                    <span aria-hidden="true">★</span> Includes Power + Love Kids
                  </p>
                )}

                {/* One compact row per date */}
                <ul className="mt-5 space-y-3">
                  {activeEvent.events.map((event) => (
                    <li
                      key={event.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#eadcc8] bg-[#fffaf3] p-3 pl-4"
                    >
                      <div className="min-w-0">
                        <p className="text-base font-bold text-[#2b2118]">{event.date}</p>
                        <p className="text-xs text-[#6f5d4b]">Fri–Sat</p>
                      </div>
                      <a
                        href={event.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 whitespace-nowrap rounded-full bg-[#b45309] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-white transition hover:bg-[#92400e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b45309]"
                      >
                        Register
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
