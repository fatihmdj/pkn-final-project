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
      <div className="h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin text-5xl mb-4">🗺️</div>
          <p className="text-gray-600 text-lg font-medium">Memuat Peta Wisata Solo...</p>
        </div>
      </div>
    );
  }

  return <MapComponent />;
}
