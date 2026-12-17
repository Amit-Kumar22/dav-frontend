'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { Branch } from '@/lib/branchService';

/** Read-only map of every branch with a location. Touches `window` at import time — load via next/dynamic with ssr: false. */
export default function BranchesMap({ branches }: { branches: Branch[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const map = L.map(containerRef.current, { scrollWheelZoom: false });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    const points: [number, number][] = [];
    for (const branch of branches) {
      if (branch.latitude == null || branch.longitude == null) continue;
      const point: [number, number] = [branch.latitude, branch.longitude];
      const color = branch.active ? '#059669' : '#94a3b8';
      // Branch names are user input, so the label is set as text, never as HTML.
      const label = document.createElement('span');
      label.textContent = branch.name;
      L.circle(point, { radius: branch.allowedRadiusMeters, color, fillOpacity: 0.15, weight: 1.5 }).addTo(map);
      L.circleMarker(point, { radius: 6, color: '#fff', weight: 2, fillColor: color, fillOpacity: 1 })
        .addTo(map)
        .bindTooltip(label, { permanent: true, direction: 'top', offset: [0, -6] });
      points.push(point);
    }
    map.fitBounds(L.latLngBounds(points), { padding: [40, 40], maxZoom: 16 });

    return () => {
      map.remove();
    };
  }, [branches]);

  return <div ref={containerRef} className="relative z-0 h-72 w-full" />;
}
