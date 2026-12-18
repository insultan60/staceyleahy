"use client";

import { useEffect, useRef } from "react";
import type * as L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { IdxListing } from "@/components/IdxListings";

const OSM = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const CENTER: [number, number] = [34.16, -118.38]; // Studio City / the Valley

const short = (p: string) => {
  const n = Number(p.replace(/[^0-9]/g, ""));
  return !n ? "" : n >= 1e6 ? `$${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, "")}M` : `$${Math.round(n / 1e3)}K`;
};

/** Price-pin map of Stacey's listings (Leaflet + free CARTO/OSM tiles, no API key). */
export default function HomeSearchMap({ items, hovered }: { items: IdxListing[]; hovered: string | null }) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const layer = useRef<L.LayerGroup | null>(null);
  const lib = useRef<typeof L | null>(null);

  useEffect(() => {
    let dead = false;
    (async () => {
      const leaflet = (await import("leaflet")).default;
      if (dead || !el.current || map.current) return;
      lib.current = leaflet;
      map.current = leaflet.map(el.current, { center: CENTER, zoom: 11, zoomControl: false, scrollWheelZoom: false });
      leaflet.control.zoom({ position: "bottomright" }).addTo(map.current);
      leaflet.tileLayer(OSM, { attribution: ATTR, maxZoom: 19, className: "hs-tiles" }).addTo(map.current);
      layer.current = leaflet.layerGroup().addTo(map.current);
      draw();
    })();
    return () => {
      dead = true;
      map.current?.remove();
      map.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function draw() {
    const leaflet = lib.current;
    if (!leaflet || !map.current || !layer.current) return;
    layer.current.clearLayers();
    const pts: [number, number][] = [];
    for (const l of items) {
      if (l.lat == null || l.lng == null) continue;
      const sold = l.status === "Sold";
      const on = hovered === l.id;
      const icon = leaflet.divIcon({
        className: "",
        html: `<span class="hs-pin${sold ? " is-sold" : ""}${on ? " is-on" : ""}">${short(sold ? l.soldPrice || l.price : l.price)}</span>`,
        iconSize: [0, 0],
      });
      leaflet
        .marker([l.lat, l.lng], { icon, zIndexOffset: on ? 1000 : 0 })
        .bindPopup(`<strong>${l.address}</strong><br>${l.city}, CA ${l.zip}`)
        .addTo(layer.current);
      pts.push([l.lat, l.lng]);
    }
    if (pts.length > 1) map.current.fitBounds(pts, { padding: [60, 60], maxZoom: 14 });
    else if (pts.length === 1) map.current.setView(pts[0], 14);
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(draw, [items, hovered]);

  return <div ref={el} className="h-full w-full" aria-label="Map of listings" />;
}
