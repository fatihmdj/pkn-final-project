"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [MapComponent, setMapComponent] = useState<React.ComponentType | null>(null);

  useEffect(() => {
    import("@/components/MapComponent").then((mod) => {
      setMapComponent(() => mod.default);
    });
  }, []);

  if (!MapComponent) {
    return (
      <div className="loading-screen">
        <div className="loading-mark" aria-hidden="true">⌖</div>
        <p>Menyiapkan peta wisata Solo...</p>
      </div>
    );
  }

  return <MapComponent />;
}
