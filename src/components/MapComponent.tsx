"use client";

import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  ZoomControl,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { wisataSolo, kategoriConfig, WisataSpot } from "@/data/wisata-solo";

// Fix default marker icon issue in Next.js
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

function createCustomIcon(kategori: WisataSpot["kategori"]) {
  const config = kategoriConfig[kategori];
  return L.divIcon({
    html: `<div style="
      background: ${config.warna};
      width: 36px;
      height: 36px;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      display: flex;
      align-items: center;
      justify-content: center;
      border: 3px solid white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    ">
      <span style="transform: rotate(45deg); font-size: 16px;">${config.icon}</span>
    </div>`,
    className: "custom-marker",
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
  });
}

function FlyToLocation({ center }: { center: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 16, { duration: 1.5 });
    }
  }, [center, map]);
  return null;
}

export default function MapComponent() {
  const [activeKategori, setActiveKategori] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpot, setSelectedSpot] = useState<WisataSpot | null>(null);
  const [flyTo, setFlyTo] = useState<[number, number] | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const filteredSpots = wisataSolo.filter((spot) => {
    const matchKategori = !activeKategori || spot.kategori === activeKategori;
    const matchSearch =
      !searchQuery ||
      spot.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      spot.deskripsi.toLowerCase().includes(searchQuery.toLowerCase());
    return matchKategori && matchSearch;
  });

  const handleSpotClick = (spot: WisataSpot) => {
    setSelectedSpot(spot);
    setFlyTo([spot.lat, spot.lng]);
  };

  return (
    <div className="h-screen w-full flex relative">
      {/* Sidebar */}
      <div
        className={`absolute top-0 left-0 h-full z-[1000] transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ width: "380px" }}
      >
        <div className="h-full bg-white shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-5 text-white">
            <div className="flex items-center justify-between mb-3">
              <h1 className="text-xl font-bold flex items-center gap-2">
                🗺️ Wisata Solo
              </h1>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-1 hover:bg-white/20 rounded-lg transition"
              >
                ✕
              </button>
            </div>
            <p className="text-blue-100 text-sm">
              Jelajahi tempat wisata menarik di Kota Solo & sekitarnya
            </p>
            {/* Search */}
            <div className="mt-3 relative">
              <input
                type="text"
                placeholder="🔍 Cari tempat wisata..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/15 backdrop-blur text-white placeholder-blue-200 focus:outline-none focus:bg-white/25 text-sm border border-white/20"
              />
            </div>
          </div>

          {/* Filter Kategori */}
          <div className="p-3 border-b flex gap-2 flex-wrap">
            <button
              onClick={() => setActiveKategori(null)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
                !activeKategori
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Semua ({wisataSolo.length})
            </button>
            {Object.entries(kategoriConfig).map(([key, config]) => {
              const count = wisataSolo.filter((s) => s.kategori === key).length;
              return (
                <button
                  key={key}
                  onClick={() =>
                    setActiveKategori(activeKategori === key ? null : key)
                  }
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
                    activeKategori === key
                      ? "text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                  style={
                    activeKategori === key
                      ? { backgroundColor: config.warna }
                      : {}
                  }
                >
                  {config.icon} {config.label} ({count})
                </button>
              );
            })}
          </div>

          {/* Daftar Tempat */}
          <div className="flex-1 overflow-y-auto">
            {filteredSpots.length === 0 ? (
              <div className="p-8 text-center text-gray-400">
                <p className="text-4xl mb-2">🔍</p>
                <p>Tidak ada hasil ditemukan</p>
              </div>
            ) : (
              filteredSpots.map((spot) => (
                <div
                  key={spot.id}
                  onClick={() => handleSpotClick(spot)}
                  className={`p-4 border-b cursor-pointer transition hover:bg-blue-50 ${
                    selectedSpot?.id === spot.id ? "bg-blue-50 border-l-4 border-l-blue-600" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{spot.gambar}</span>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-800 text-sm leading-tight">
                        {spot.nama}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {spot.deskripsi}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span
                          className="text-xs px-2 py-0.5 rounded-full text-white"
                          style={{
                            backgroundColor:
                              kategoriConfig[spot.kategori].warna,
                          }}
                        >
                          {kategoriConfig[spot.kategori].label}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="p-3 border-t bg-gray-50 text-center text-xs text-gray-400">
            Menampilkan {filteredSpots.length} dari {wisataSolo.length} tempat wisata
          </div>
        </div>
      </div>

      {/* Toggle Sidebar Button */}
      {!sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="absolute top-4 left-4 z-[1000] bg-white p-3 rounded-xl shadow-lg hover:shadow-xl transition text-lg"
        >
          ☰
        </button>
      )}

      {/* Map */}
      <div className="flex-1">
        <MapContainer
          center={[-7.5755, 110.8254]}
          zoom={13}
          style={{ height: "100%", width: "100%" }}
          zoomControl={false}
        >
          <ZoomControl position="bottomright" />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <FlyToLocation center={flyTo} />

          {filteredSpots.map((spot) => (
            <Marker
              key={spot.id}
              position={[spot.lat, spot.lng]}
              icon={createCustomIcon(spot.kategori)}
              eventHandlers={{
                click: () => setSelectedSpot(spot),
              }}
            >
              <Popup maxWidth={300} className="custom-popup">
                <div className="p-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{spot.gambar}</span>
                    <h3 className="font-bold text-gray-800 text-base leading-tight">
                      {spot.nama}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    {spot.deskripsi}
                  </p>
                  <div className="space-y-1.5 text-xs text-gray-500">
                    <p className="flex items-center gap-1.5">
                      📍 {spot.alamat}
                    </p>
                    {spot.jam_buka && (
                      <p className="flex items-center gap-1.5">
                        🕐 {spot.jam_buka}
                      </p>
                    )}
                  </div>
                  <div className="mt-3">
                    <span
                      className="text-xs px-3 py-1 rounded-full text-white inline-block"
                      style={{
                        backgroundColor: kategoriConfig[spot.kategori].warna,
                      }}
                    >
                      {kategoriConfig[spot.kategori].label}
                    </span>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Selected Spot Detail Panel (Bottom) */}
      {selectedSpot && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[1000] bg-white rounded-2xl shadow-2xl p-5 max-w-lg w-[90%] border">
          <button
            onClick={() => setSelectedSpot(null)}
            className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-lg"
          >
            ✕
          </button>
          <div className="flex items-start gap-3">
            <span className="text-4xl">{selectedSpot.gambar}</span>
            <div>
              <h2 className="font-bold text-lg text-gray-800">
                {selectedSpot.nama}
              </h2>
              <span
                className="text-xs px-2 py-0.5 rounded-full text-white inline-block mt-1"
                style={{
                  backgroundColor:
                    kategoriConfig[selectedSpot.kategori].warna,
                }}
              >
                {kategoriConfig[selectedSpot.kategori].label}
              </span>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-3">{selectedSpot.deskripsi}</p>
          <div className="mt-3 space-y-1 text-sm text-gray-500">
            <p>📍 {selectedSpot.alamat}</p>
            {selectedSpot.jam_buka && <p>🕐 {selectedSpot.jam_buka}</p>}
          </div>
          <a
            href={`https://www.google.com/maps?q=${selectedSpot.lat},${selectedSpot.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition"
          >
            🧭 Buka di Google Maps
          </a>
        </div>
      )}
    </div>
  );
}

